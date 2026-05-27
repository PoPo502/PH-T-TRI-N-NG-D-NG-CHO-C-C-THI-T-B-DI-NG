const express = require('express');
const router = express.Router();
const { Op, Sequelize } = require('sequelize');
const {
    Category, DietType, Recipe, RecipeStep, RecipeIngredient,
    Ingredient, NutritionFact, Review, Favorite, RecipeCategory
} = require('../models');
const { authenticateToken } = require('../middleware/auth');

/**
 * Route module cho cong thuc nau an.
 *
 * Phan ca nhan trong bao cao tap trung vao GET /api/recipes. Endpoint nay
 * nhan query parameter tu Android:
 * - search: tu khoa tim theo title.
 * - category: id danh muc.
 * - difficulty: do kho.
 * - diet_or: cac diet tag chi can khop mot tag.
 * - diet_and: cac tag kieng/di ung phai khop tat ca.
 * - page, limit: phan trang.
 *
 * Cac route khac van duoc giu lai vi day la backend that cua project.
 */

// ─────────────────────────────────────────────
// HELPERS (shared recipe includes)
// ─────────────────────────────────────────────
// Cac include dung chung khi tra ve cong thuc.
// Android can categories, dietTypes, steps, nutrition va ingredients de hien thi list/detail.
const recipeIncludes = [
    { model: Category },
    { model: Category, as: 'categories', through: { attributes: [] } },
    { model: DietType, as: 'dietTypes', through: { attributes: [] } },
    { model: DietType, as: 'primaryDietType' },
    { model: RecipeStep, as: 'steps', order: [['step_number', 'ASC']] },
    { model: NutritionFact, as: 'nutrition' },
    {
        model: Ingredient,
        as: 'ingredients',
        through: { attributes: ['quantity', 'unit'] }
    }
];

const recipeSummaryAttributes = ['id', 'title', 'image_url', 'cook_time', 'difficulty', 'servings', 'calories', 'category_id', 'diet_type_id'];

// ─────────────────────────────────────────────
// CATEGORIES
// ─────────────────────────────────────────────
router.get('/categories', async (req, res) => {
    try {
        // Android dung danh sach category de hien thi va truyen category_id vao RecipeListActivity.
        const categories = await Category.findAll();
        res.json(categories);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// ─────────────────────────────────────────────
// INGREDIENTS
// ─────────────────────────────────────────────
router.get('/ingredients', async (req, res) => {
    try {
        // Danh sach nguyen lieu dung cho smart-fridge va cac man hinh lien quan.
        const ingredients = await Ingredient.findAll({ order: [['name', 'ASC']] });
        res.json(ingredients);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// ─────────────────────────────────────────────
// RECIPES (with pagination)
// ─────────────────────────────────────────────

/**
 * GET /api/recipes
 * API chinh cua chuc nang tim kiem va loc cong thuc.
 *
 * Query parameters:
 * - search: tu khoa tim theo ten cong thuc
 * - category: id danh muc can loc
 * - difficulty: do kho, bo qua neu la "Tat ca"
 * - diet_or: danh sach diet_type_id dang OR, vi du "1,2,3"
 * - diet_and: danh sach diet_type_id dang AND, vi du "5,6"
 * - page, limit: phan trang ket qua
 */
router.get('/recipes', async (req, res) => {
    try {
        const where = {};
        if (req.query.diet)     where.diet_type_id = req.query.diet;
        if (req.query.search) {
            // Tim theo ten cong thuc. Hien tai search online chua join ingredients.
            where.title = { [Op.like]: `%${req.query.search}%` };
        }

        // Neu nguoi dung khong chon "Tat ca" thi loc truc tiep theo cot difficulty.
        if (req.query.difficulty && req.query.difficulty !== 'Tất cả') {
            where.difficulty = req.query.difficulty;
        }

        // Xu ly bo loc nhieu tag:
        // - diet_or lay hop cac recipe_id co it nhat mot tag.
        // - diet_and lay giao cac recipe_id co day du moi tag.
        if (req.query.filters || req.query.diet_or || req.query.diet_and) {
            const { RecipeDietType } = require('../models');
            let orIds = [];

            // Legacy filters support
            if (req.query.filters) {
                const filters = req.query.filters.split(',').map(f => f.trim().toLowerCase());
                const filterMap = { vegetarian: 1, keto: 2, lowcarb: 3, eatclean: 4, glutenfree: 5, dairyfree: 6, seafoodfree: 7, peanutfree: 8 };
                filters.forEach(f => { if (filterMap[f]) orIds.push(filterMap[f]); });
            }

            if (req.query.diet_or) {
                orIds = orIds.concat(req.query.diet_or.split(',').map(Number).filter(n => !isNaN(n)));
            }

            let andIds = req.query.diet_and ? req.query.diet_and.split(',').map(Number).filter(n => !isNaN(n)) : [];
            let recipeIds = null;

            if (orIds.length > 0) {
                // OR: chi can cong thuc co mot trong cac diet_type_id da chon.
                const orMatches = await RecipeDietType.findAll({ attributes: ['recipe_id'], where: { diet_type_id: { [Op.in]: orIds } } });
                recipeIds = new Set(orMatches.map(r => r.recipe_id));
            }

            for (const andId of andIds) {
                // AND: moi dieu kien lay ra mot tap recipe_id, sau do intersect cac tap.
                const andMatches = await RecipeDietType.findAll({ attributes: ['recipe_id'], where: { diet_type_id: andId } });
                const currentSet = new Set(andMatches.map(r => r.recipe_id));
                if (recipeIds === null) {
                    recipeIds = currentSet;
                } else {
                    // Intersect
                    recipeIds = new Set([...recipeIds].filter(x => currentSet.has(x)));
                }
            }

            if (recipeIds !== null) {
                if (recipeIds.size === 0) return res.json([]);
                where.id = { ...where.id, [Op.in]: Array.from(recipeIds) };
            }
        }

        // Loc danh muc theo quan he nhieu-nhieu Recipe <-> Category.
        // required: true bien include thanh INNER JOIN de chi lay recipe thuoc category do.
        let includeOverride = [...recipeIncludes];
        if (req.query.category) {
            includeOverride = recipeIncludes.map(inc => {
                if (inc.as === 'categories') {
                    return { ...inc, where: { id: req.query.category }, required: true };
                }
                return inc;
            });
        }

        const options = {
            where,
            include: includeOverride,
            order: [['id', 'ASC']]
        };

        // Phan trang de app Android co the tai them khi cuon danh sach.
        // offset = (page - 1) * limit, trung voi currentPage trong RecipeListActivity.
        const page = parseInt(req.query.page) || 0;
        const limit = parseInt(req.query.limit) || 0;
        if (limit > 0) {
            options.limit = limit;
            if (page > 0) options.offset = (page - 1) * limit;
        }

        const recipes = await Recipe.findAll(options);
        res.json(recipes);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/recipes/search?q=keyword
router.get('/recipes/search', async (req, res) => {
    try {
        const q = req.query.q || '';
        const limit = parseInt(req.query.limit) || 50;
        const page = parseInt(req.query.page) || 1;

        const recipes = await Recipe.findAll({
            where: { title: { [Op.like]: `%${q}%` } },
            include: [{ model: Category }],
            order: [['id', 'ASC']],
            limit,
            offset: (page - 1) * limit
        });
        res.json(recipes);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/recipes/recommendations — AI-1: Gợi ý công thức thông minh
router.get('/recipes/recommendations', authenticateToken, async (req, res) => {
    try {
        const favorites = await Favorite.findAll({
            where: { user_id: req.user.id },
            include: [{ model: Recipe }]
        });

        const favoritedRecipeIds = favorites.map(f => f.recipe_id);
        let recommendedRecipes = [];

        if (favoritedRecipeIds.length > 0) {
            const categoryCounts = {};
            favorites.forEach(f => {
                const r = f.Recipe;
                if (r && r.category_id) categoryCounts[r.category_id] = (categoryCounts[r.category_id] || 0) + 1;
            });

            const topCategories = Object.keys(categoryCounts).sort((a, b) => categoryCounts[b] - categoryCounts[a]).slice(0, 2);

            if (topCategories.length > 0) {
                recommendedRecipes = await Recipe.findAll({
                    where: {
                        category_id: { [Op.in]: topCategories },
                        id: { [Op.notIn]: favoritedRecipeIds }
                    },
                    include: recipeIncludes,
                    limit: 8,
                    order: Sequelize.literal('RANDOM()')
                });
            }
        }

        if (recommendedRecipes.length < 5) {
            const excludeIds = [...favoritedRecipeIds, ...recommendedRecipes.map(r => r.id)];
            const fallbackRecipes = await Recipe.findAll({
                where: { id: { [Op.notIn]: excludeIds } },
                include: recipeIncludes,
                limit: 10 - recommendedRecipes.length,
                order: Sequelize.literal('RANDOM()')
            });
            recommendedRecipes = [...recommendedRecipes, ...fallbackRecipes];
        }

        res.json(recommendedRecipes);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/recipes/smart-fridge — AI-2: Gợi ý theo nguyên liệu (Optimized)
router.post('/recipes/smart-fridge', async (req, res) => {
    try {
        const { ingredients } = req.body;
        if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
            return res.status(400).json({ error: "Missing ingredients array" });
        }

        const userIngs = ingredients.map(i => i.toLowerCase().trim()).filter(i => i);

        // OPTIMIZED: Use RecipeIngredient to pre-filter recipes with matching ingredients
        const matchConditions = userIngs.map(ing => ({ name: { [Op.like]: `%${ing}%` } }));

        const matchingIngredientIds = await Ingredient.findAll({
            attributes: ['id'],
            where: { [Op.or]: matchConditions }
        });

        const ingIds = matchingIngredientIds.map(i => i.id);

        // If no matching ingredients found at all, return empty
        if (ingIds.length === 0) {
            return res.json([]);
        }

        // Only load recipes that have at least one matching ingredient via join
        const { RecipeIngredient } = require('../models');
        const matchingRecipeIds = await RecipeIngredient.findAll({
            attributes: [[Sequelize.fn('DISTINCT', Sequelize.col('recipe_id')), 'recipe_id']],
            where: { ingredient_id: { [Op.in]: ingIds } }
        });

        const recipeIds = matchingRecipeIds.map(r => r.recipe_id);
        if (recipeIds.length === 0) {
            return res.json([]);
        }

        const candidateRecipes = await Recipe.findAll({
            where: { id: { [Op.in]: recipeIds } },
            include: recipeIncludes
        });

        const scoredRecipes = [];
        for (let recipe of candidateRecipes) {
            let matchCount = 0;
            const recipeIngs = recipe.ingredients || [];

            recipeIngs.forEach(ri => {
                if (!ri.name) return;
                const dbName = ri.name.toLowerCase();
                for (let input of userIngs) {
                    if (dbName.includes(input)) { matchCount++; break; }
                }
            });

            if (matchCount > 0) {
                const totalRecipeIngs = recipeIngs.length > 0 ? recipeIngs.length : 1;
                const matchPercentage = Math.round((matchCount / totalRecipeIngs) * 100);
                const plainRecipe = recipe.get({ plain: true });
                plainRecipe.matchPercentage = matchPercentage;
                plainRecipe.matchCount = matchCount;
                scoredRecipes.push(plainRecipe);
            }
        }

        scoredRecipes.sort((a, b) => {
            if (b.matchPercentage !== a.matchPercentage) return b.matchPercentage - a.matchPercentage;
            return b.matchCount - a.matchCount;
        });

        res.json(scoredRecipes.slice(0, 50));
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/recipes/category/:categoryId
router.get('/recipes/category/:categoryId', async (req, res) => {
    try {
        let includeOverride = recipeIncludes.map(inc => {
            if (inc.as === 'categories') {
                return { ...inc, where: { id: req.params.categoryId }, required: true };
            }
            return inc;
        });

        const recipes = await Recipe.findAll({
            include: includeOverride,
            order: [['id', 'ASC']]
        });
        res.json(recipes);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/recipes/:id — chi tiết 1 công thức
router.get('/recipes/:id', async (req, res) => {
    try {
        const recipe = await Recipe.findByPk(req.params.id, { include: recipeIncludes });
        if (!recipe) return res.status(404).json({ error: 'Recipe not found' });
        res.json(recipe);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/recipes — tạo công thức mới (yêu cầu đăng nhập)
router.post('/recipes', authenticateToken, async (req, res) => {
    try {
        const { title, description, image_url, cook_time, difficulty, servings, calories, category_id, diet_type_id } = req.body;
        if (!title) return res.status(400).json({ error: 'title is required' });
        if (cook_time && (isNaN(cook_time) || cook_time < 0)) return res.status(400).json({ error: 'cook_time must be a positive number' });
        if (servings && (isNaN(servings) || servings < 1)) return res.status(400).json({ error: 'servings must be at least 1' });
        const recipe = await Recipe.create({ title, description, image_url, cook_time, difficulty, servings, calories, category_id, diet_type_id });
        res.status(201).json(recipe);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// ─────────────────────────────────────────────
// RECIPE STEPS
// ─────────────────────────────────────────────
router.get('/recipes/:id/steps', async (req, res) => {
    try {
        const steps = await RecipeStep.findAll({
            where: { recipe_id: req.params.id },
            order: [['step_number', 'ASC']]
        });
        res.json(steps);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/recipes/:id/steps', authenticateToken, async (req, res) => {
    try {
        const recipe = await Recipe.findByPk(req.params.id);
        if (!recipe) return res.status(404).json({ error: 'Recipe not found' });

        const { step_number, instruction, timer_seconds } = req.body;
        if (!instruction) return res.status(400).json({ error: 'instruction is required' });
        const step = await RecipeStep.create({
            recipe_id: req.params.id, step_number, instruction, timer_seconds: timer_seconds || 0
        });
        res.status(201).json(step);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// ─────────────────────────────────────────────
// RECIPE INGREDIENTS
// ─────────────────────────────────────────────
router.get('/recipes/:id/ingredients', async (req, res) => {
    try {
        const recipe = await Recipe.findByPk(req.params.id, {
            include: [{
                model: Ingredient, as: 'ingredients',
                through: { attributes: ['quantity', 'unit'] }
            }]
        });
        if (!recipe) return res.status(404).json({ error: 'Recipe not found' });
        res.json(recipe.ingredients);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// ─────────────────────────────────────────────
// NUTRITION FACTS
// ─────────────────────────────────────────────
router.get('/recipes/:id/nutrition', async (req, res) => {
    try {
        const nutrition = await NutritionFact.findOne({ where: { recipe_id: req.params.id } });
        if (!nutrition) return res.status(404).json({ error: 'No nutrition data' });
        res.json(nutrition);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// ─────────────────────────────────────────────
// REVIEWS
// ─────────────────────────────────────────────
router.get('/recipes/:id/reviews', async (req, res) => {
    try {
        const reviews = await Review.findAll({
            where: { recipe_id: req.params.id },
            order: [['id', 'DESC']]
        });
        const avg = reviews.length
            ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
            : null;
        res.json({ average_rating: avg, count: reviews.length, reviews });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/recipes/:id/reviews', authenticateToken, async (req, res) => {
    try {
        const { rating, comment } = req.body;
        if (!rating || rating < 1 || rating > 5)
            return res.status(400).json({ error: 'rating must be between 1 and 5' });

        const existing = await Review.findOne({
            where: { recipe_id: req.params.id, user_id: req.user.id }
        });
        if (existing) {
            existing.rating  = rating;
            existing.comment = comment || existing.comment;
            await existing.save();
            return res.json({ ...existing.toJSON(), updated: true });
        }

        const review = await Review.create({
            recipe_id: req.params.id,
            rating,
            comment,
            author: req.user.email,
            user_id: req.user.id
        });
        res.status(201).json(review);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

router.delete('/recipes/:id/reviews/:reviewId', authenticateToken, async (req, res) => {
    try {
        const review = await Review.findOne({
            where: { id: req.params.reviewId, recipe_id: req.params.id, user_id: req.user.id }
        });
        if (!review) return res.status(404).json({ error: 'Review not found or not authorized' });
        await review.destroy();
        res.json({ message: 'Review deleted' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// Export both router and shared helpers
module.exports = router;
module.exports.recipeIncludes = recipeIncludes;
module.exports.recipeSummaryAttributes = recipeSummaryAttributes;

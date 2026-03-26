const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const {
    Category, DietType, Recipe, RecipeStep, RecipeIngredient,
    Ingredient, NutritionFact, Review, Post, PostComment
} = require('../models');

// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────
const recipeIncludes = [
    { model: Category },
    { model: DietType },
    { model: RecipeStep, as: 'steps', order: [['step_number', 'ASC']] },
    { model: NutritionFact, as: 'nutrition' },
    {
        model: Ingredient,
        as: 'ingredients',
        through: { attributes: ['quantity', 'unit'] }
    }
];

// ─────────────────────────────────────────────
// CATEGORIES
// ─────────────────────────────────────────────

// GET /api/categories
router.get('/categories', async (req, res) => {
    try {
        const categories = await Category.findAll();
        res.json(categories);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// ─────────────────────────────────────────────
// INGREDIENTS
// ─────────────────────────────────────────────

// GET /api/ingredients
router.get('/ingredients', async (req, res) => {
    try {
        const ingredients = await Ingredient.findAll({ order: [['name', 'ASC']] });
        res.json(ingredients);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// ─────────────────────────────────────────────
// RECIPES
// ─────────────────────────────────────────────

// GET /api/recipes  (+ ?search=keyword, ?category=id, ?diet=id, ?limit=n)
router.get('/recipes', async (req, res) => {
    try {
        const where = {};
        if (req.query.category) where.category_id = req.query.category;
        if (req.query.diet)     where.diet_type_id = req.query.diet;
        if (req.query.search) {
            where.title = { [Op.like]: `%${req.query.search}%` };
        }
        const options = {
            where,
            include: recipeIncludes,
            order: [['id', 'ASC']]
        };
        if (req.query.limit) options.limit = parseInt(req.query.limit);

        const recipes = await Recipe.findAll(options);
        res.json(recipes);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/recipes/search?q=keyword
router.get('/recipes/search', async (req, res) => {
    try {
        const q = req.query.q || '';
        const recipes = await Recipe.findAll({
            where: { title: { [Op.like]: `%${q}%` } },
            include: [{ model: Category }],
            order: [['id', 'ASC']]
        });
        res.json(recipes);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/recipes/category/:categoryId
router.get('/recipes/category/:categoryId', async (req, res) => {
    try {
        const recipes = await Recipe.findAll({
            where: { category_id: req.params.categoryId },
            include: recipeIncludes,
            order: [['id', 'ASC']]
        });
        res.json(recipes);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/recipes/:id  — chi tiết 1 công thức
router.get('/recipes/:id', async (req, res) => {
    try {
        const recipe = await Recipe.findByPk(req.params.id, { include: recipeIncludes });
        if (!recipe) return res.status(404).json({ error: 'Recipe not found' });
        res.json(recipe);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/recipes  — tạo công thức mới
router.post('/recipes', async (req, res) => {
    try {
        const { title, description, image_url, cook_time, difficulty, servings, calories, category_id, diet_type_id } = req.body;
        if (!title) return res.status(400).json({ error: 'title is required' });
        const recipe = await Recipe.create({ title, description, image_url, cook_time, difficulty, servings, calories, category_id, diet_type_id });
        res.status(201).json(recipe);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// ─────────────────────────────────────────────
// RECIPE STEPS
// ─────────────────────────────────────────────

// GET /api/recipes/:id/steps
router.get('/recipes/:id/steps', async (req, res) => {
    try {
        const steps = await RecipeStep.findAll({
            where: { recipe_id: req.params.id },
            order: [['step_number', 'ASC']]
        });
        res.json(steps);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/recipes/:id/steps
router.post('/recipes/:id/steps', async (req, res) => {
    try {
        const { step_number, instruction, timer_seconds } = req.body;
        const step = await RecipeStep.create({
            recipe_id: req.params.id, step_number, instruction, timer_seconds: timer_seconds || 0
        });
        res.status(201).json(step);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// ─────────────────────────────────────────────
// RECIPE INGREDIENTS
// ─────────────────────────────────────────────

// GET /api/recipes/:id/ingredients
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

// GET /api/recipes/:id/nutrition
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

// GET /api/recipes/:id/reviews
router.get('/recipes/:id/reviews', async (req, res) => {
    try {
        const reviews = await Review.findAll({
            where: { recipe_id: req.params.id },
            order: [['id', 'DESC']]
        });
        // Tính rating trung bình
        const avg = reviews.length
            ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
            : null;
        res.json({ average_rating: avg, count: reviews.length, reviews });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/recipes/:id/reviews
router.post('/recipes/:id/reviews', async (req, res) => {
    try {
        const { rating, comment, author } = req.body;
        if (!rating || rating < 1 || rating > 5)
            return res.status(400).json({ error: 'rating must be between 1 and 5' });
        const review = await Review.create({
            recipe_id: req.params.id, rating, comment, author: author || 'Ẩn danh'
        });
        res.status(201).json(review);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// ─────────────────────────────────────────────
// COMMUNITY POSTS
// ─────────────────────────────────────────────

// GET /api/community/posts
router.get('/community/posts', async (req, res) => {
    try {
        const posts = await Post.findAll({
            include: [{ model: PostComment, as: 'comments', order: [['created_at', 'ASC']] }],
            order: [['created_at', 'DESC']]
        });
        res.json(posts);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/community/posts/:id
router.get('/community/posts/:id', async (req, res) => {
    try {
        const post = await Post.findByPk(req.params.id, {
            include: [{ model: PostComment, as: 'comments' }]
        });
        if (!post) return res.status(404).json({ error: 'Post not found' });
        res.json(post);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/community/posts
router.post('/community/posts', async (req, res) => {
    try {
        const { title, content, author, image_url } = req.body;
        if (!title || !content) return res.status(400).json({ error: 'title and content are required' });
        const post = await Post.create({
            title, content,
            author: author || 'Ẩn danh',
            image_url: image_url || null,
            created_at: new Date(),
            likes: 0
        });
        res.status(201).json(post);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/community/posts/:id/like  — tăng like
router.post('/community/posts/:id/like', async (req, res) => {
    try {
        const post = await Post.findByPk(req.params.id);
        if (!post) return res.status(404).json({ error: 'Post not found' });
        await post.increment('likes');
        await post.reload();
        res.json({ likes: post.likes });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/community/posts/:id/comments
router.post('/community/posts/:id/comments', async (req, res) => {
    try {
        const { author, content } = req.body;
        if (!content) return res.status(400).json({ error: 'content is required' });
        const comment = await PostComment.create({
            post_id: req.params.id,
            author: author || 'Ẩn danh',
            content,
            created_at: new Date()
        });
        res.status(201).json(comment);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// ─────────────────────────────────────────────
// HEALTH CHECK
// ─────────────────────────────────────────────
router.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

module.exports = router;

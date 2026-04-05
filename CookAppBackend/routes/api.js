const express = require('express');
const router = express.Router();
const { Op, Sequelize } = require('sequelize');
const {
    Category, DietType, Recipe, RecipeStep, RecipeIngredient,
    Ingredient, NutritionFact, Review, Post, PostComment,
    Favorite, ShoppingList, ShoppingListItem, Notification, PostLike, User, RecipeCategory,
    StoreProduct, SavedPost, Order
} = require('../models');
const { authenticateToken, optionalAuthenticateToken } = require('../middleware/auth');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────
const recipeIncludes = [
    { model: Category },                                        // primary category (backward compat)
    { model: Category, as: 'categories', through: { attributes: [] } },  // M-N categories array
    { model: DietType, as: 'dietTypes', through: { attributes: [] } }, // M-N Tags (Diets/Exclusions)
    { model: DietType, as: 'primaryDietType' }, // Backward compat (optional)
    { model: RecipeStep, as: 'steps', order: [['step_number', 'ASC']] },
    { model: NutritionFact, as: 'nutrition' },
    {
        model: Ingredient,
        as: 'ingredients',
        through: { attributes: ['quantity', 'unit'] }
    }
];

// Recipe summary (lightweight, for lists)
const recipeSummaryAttributes = ['id', 'title', 'image_url', 'cook_time', 'difficulty', 'servings', 'calories', 'category_id', 'diet_type_id'];

// ─────────────────────────────────────────────
// CATEGORIES
// ─────────────────────────────────────────────
router.get('/categories', async (req, res) => {
    try {
        const categories = await Category.findAll();
        res.json(categories);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// ─────────────────────────────────────────────
// INGREDIENTS
// ─────────────────────────────────────────────
router.get('/ingredients', async (req, res) => {
    try {
        const ingredients = await Ingredient.findAll({ order: [['name', 'ASC']] });
        res.json(ingredients);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// ─────────────────────────────────────────────
// STORE PRODUCTS (siêu thị / sàn TMĐT)
// ─────────────────────────────────────────────

// GET /api/store-products?q=tên_nguyên_liệu
// Tìm kiếm sản phẩm có sẵn trong cửa hàng theo tên nguyên liệu
router.get('/store-products', async (req, res) => {
    try {
        const where = { in_stock: true };
        if (req.query.q) {
            where.ingredient_name = { [Op.like]: `%${req.query.q}%` };
        }
        if (req.query.store) {
            where.store_name = req.query.store;
        }
        const products = await StoreProduct.findAll({
            where,
            order: [['price_dong', 'ASC']]
        });
        res.json(products);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/store-products/check-ingredients
// Kiểm tra nhiều nguyên liệu cùng lúc → trả Map: tên_nguyên_liệu → [{store, product, price}]
router.post('/store-products/check-ingredients', async (req, res) => {
    try {
        const names = req.body.names; // string[]
        if (!names || !Array.isArray(names)) {
            return res.status(400).json({ error: '"names" phải là mảng string' });
        }

        const result = {};

        for (const name of names) {
            const products = await StoreProduct.findAll({
                where: {
                    ingredient_name: { [Op.like]: `%${name}%` },
                    in_stock: true
                },
                order: [['price_dong', 'ASC']],
                limit: 5
            });
            result[name] = products.map(p => ({
                id:           p.id,
                product_name: p.product_name,
                unit:         p.unit,
                price_dong:   p.price_dong,
                store_name:   p.store_name,
                store_logo_url: p.store_logo_url,
                image_url:    p.image_url,
                rating:       p.rating
            }));
        }

        res.json(result);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/stores  — danh sách cửa hàng
router.get('/stores', async (req, res) => {
    try {
        const stores = await StoreProduct.findAll({
            attributes: [[require('sequelize').fn('DISTINCT', require('sequelize').col('store_name')), 'store_name'], 'store_logo_url'],
            where: { in_stock: true }
        });
        res.json([...new Map(stores.map(s => [s.store_name, s])).values()]);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// ─────────────────────────────────────────────
// RECIPES
// ─────────────────────────────────────────────

// GET /api/recipes  (+ ?search=keyword, ?category=id, ?diet=id, ?limit=n, ?filters=vegetarian,keto)
router.get('/recipes', async (req, res) => {
    try {
        const where = {};
        if (req.query.diet)     where.diet_type_id = req.query.diet;
        if (req.query.search) {
            where.title = { [Op.like]: `%${req.query.search}%` };
        }

        // Multi-diet filter
        if (req.query.filters) {
            const filters = req.query.filters.split(',').map(f => f.trim().toLowerCase());
            const filterMap = {
                vegetarian:  2,
                keto:        3,
                lowcarb:     4,
                glutenfree:  5
            };
            const dietIds = [];
            filters.forEach(f => {
                if (filterMap[f]) dietIds.push(filterMap[f]);
            });
            if (dietIds.length > 0) {
                if (where.diet_type_id) {
                    // if ?diet= was also provided, we can wrap in an array if needed, but let's just override or use Op.in
                    dietIds.push(where.diet_type_id);
                }
                where.diet_type_id = { [Op.in]: dietIds };
            }
        }

        // Lọc theo category M-N
        let includeOverride = [...recipeIncludes];
        if (req.query.category) {
            // Lọc qua bảng recipe_categories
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

// GET /api/recipes/recommendations  — AI-1: Gợi ý công thức thông minh (Yêu cầu đăng nhập)
router.get('/recipes/recommendations', authenticateToken, async (req, res) => {
    try {
        // 1. Phân tích favorites của user
        const favorites = await Favorite.findAll({
            where: { user_id: req.user.id },
            include: [{ model: Recipe }]
        });

        const favoritedRecipeIds = favorites.map(f => f.recipe_id);
        let recommendedRecipes = [];

        if (favoritedRecipeIds.length > 0) {
            // 2. Tìm danh mục món ăn (category_id) mà user hay thích nhất
            const categoryCounts = {};
            const dietCounts = {};
            
            favorites.forEach(f => {
                const r = f.Recipe;
                if (r) {
                    if (r.category_id) categoryCounts[r.category_id] = (categoryCounts[r.category_id] || 0) + 1;
                    if (r.diet_type_id) dietCounts[r.diet_type_id] = (dietCounts[r.diet_type_id] || 0) + 1;
                }
            });

            const topCategories = Object.keys(categoryCounts).sort((a, b) => categoryCounts[b] - categoryCounts[a]).slice(0, 2);
            
            // 3. Gợi ý các món cùng category nhưng user chưa thả tim
            if (topCategories.length > 0) {
                recommendedRecipes = await Recipe.findAll({
                    where: {
                        category_id: { [Op.in]: topCategories },
                        id: { [Op.notIn]: favoritedRecipeIds }
                    },
                    include: recipeIncludes,
                    limit: 8,
                    order: Sequelize.literal('RANDOM()') // Lấy ngẫu nhiên để UI luôn mới
                });
            }
        }

        // 4. Fallback: Nếu không khai thác được từ favorites, hiển thị ngẫu nhiên các món chưa thích
        if (recommendedRecipes.length < 5) {
            const excludeIds = [...favoritedRecipeIds, ...recommendedRecipes.map(r => r.id)];
            const fallbackRecipes = await Recipe.findAll({
                where: {
                    id: { [Op.notIn]: excludeIds }
                },
                include: recipeIncludes,
                limit: 10 - recommendedRecipes.length,
                order: Sequelize.literal('RANDOM()')
            });
            recommendedRecipes = [...recommendedRecipes, ...fallbackRecipes];
        }

        res.json(recommendedRecipes);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/recipes/smart-fridge  — AI-2: Gợi ý theo nguyên liệu (Smart Fridge)
router.post('/recipes/smart-fridge', async (req, res) => {
    try {
        const { ingredients } = req.body;
        if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
            return res.status(400).json({ error: "Missing ingredients array" });
        }

        const userIngs = ingredients.map(i => i.toLowerCase().trim()).filter(i => i);

        const allRecipes = await Recipe.findAll({
            include: recipeIncludes
        });

        const scoredRecipes = [];

        for (let recipe of allRecipes) {
            let matchCount = 0;
            const recipeIngs = recipe.ingredients || [];
            
            recipeIngs.forEach(ri => {
                if (!ri.name) return;
                const dbName = ri.name.toLowerCase();
                for (let input of userIngs) {
                    if (dbName.includes(input)) {
                        matchCount++;
                        break;
                    }
                }
            });

            if (matchCount > 0) {
                const totalRecipeIngs = recipeIngs.length > 0 ? recipeIngs.length : 1;
                const matchPercentage = Math.round((matchCount / totalRecipeIngs) * 100);
                
                const plainRecipe = recipe.get({ plain: true });
                plainRecipe.matchPercentage = matchPercentage; // Custom field Android sẽ nhận vào @SerializedName("matchPercentage")
                plainRecipe.matchCount = matchCount;

                scoredRecipes.push(plainRecipe);
            }
        }

        // Sort descending by percentage
        scoredRecipes.sort((a, b) => {
            if (b.matchPercentage !== a.matchPercentage) {
                return b.matchPercentage - a.matchPercentage;
            }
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
router.get('/recipes/:id/steps', async (req, res) => {
    try {
        const steps = await RecipeStep.findAll({
            where: { recipe_id: req.params.id },
            order: [['step_number', 'ASC']]
        });
        res.json(steps);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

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

// GET /api/recipes/:id/reviews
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

// POST /api/recipes/:id/reviews  — Yêu cầu đăng nhập
router.post('/recipes/:id/reviews', authenticateToken, async (req, res) => {
    try {
        const { rating, comment } = req.body;
        if (!rating || rating < 1 || rating > 5)
            return res.status(400).json({ error: 'rating must be between 1 and 5' });

        // Prevent duplicate review từ cùng user cho cùng recipe
        const existing = await Review.findOne({
            where: { recipe_id: req.params.id, user_id: req.user.id }
        });
        if (existing) {
            // Update instead of creating duplicate
            existing.rating  = rating;
            existing.comment = comment || existing.comment;
            await existing.save();
            return res.json({ ...existing.toJSON(), updated: true });
        }

        const review = await Review.create({
            recipe_id: req.params.id,
            rating,
            comment,
            author: req.user.email, // luôn dùng email từ JWT
            user_id: req.user.id
        });
        res.status(201).json(review);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// DELETE /api/recipes/:id/reviews/:reviewId  — Chỉ owner mới xóa được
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

// ─────────────────────────────────────────────
// COMMUNITY POSTS
// ─────────────────────────────────────────────

// GET /api/community/posts
router.get('/community/posts', optionalAuthenticateToken, async (req, res) => {
    try {
        const currentUserId = req.user ? req.user.id : null;

        const posts = await Post.findAll({
            include: [{ model: PostComment, as: 'comments' }],
            order: [['created_at', 'DESC']]
        });

        // Đính kèm is_liked_by_me + is_saved_by_me cho từng post
        let likedSet = new Set();
        let savedSet = new Set();
        if (currentUserId) {
            const myLikes = await PostLike.findAll({ where: { user_id: currentUserId } });
            myLikes.forEach(l => likedSet.add(l.post_id));
            const mySaves = await SavedPost.findAll({ where: { user_id: currentUserId } });
            mySaves.forEach(s => savedSet.add(s.post_id));
        }

        res.json(posts.map(p => ({ ...p.toJSON(), is_liked_by_me: likedSet.has(p.id), is_saved_by_me: savedSet.has(p.id) })));
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/community/posts/saved  — lấy danh sách bài đã lưu (PHẢI đặt trước /:id)
router.get('/community/posts/saved', authenticateToken, async (req, res) => {
    try {
        const savedPosts = await SavedPost.findAll({
            where: { user_id: req.user.id },
            include: [{
                model: Post,
                include: [{ model: PostComment, as: 'comments' }]
            }],
            order: [['created_at', 'DESC']]
        });
        const posts = savedPosts
            .filter(sp => sp.Post)
            .map(sp => ({ ...sp.Post.toJSON(), is_liked_by_me: false, is_saved_by_me: true }));
        res.json(posts);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/community/posts/mine  — Bài viết của user đang đăng nhập (PHẢI đặt trước /:id)
router.get('/community/posts/mine', authenticateToken, async (req, res) => {
    try {
        const posts = await Post.findAll({
            where: { user_id: req.user.id },
            include: [{ model: PostComment, as: 'comments', order: [['created_at', 'ASC']] }],
            order: [['created_at', 'DESC']]
        });
        res.json(posts);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/community/posts/:id
router.get('/community/posts/:id', optionalAuthenticateToken, async (req, res) => {
    try {
        const currentUserId = req.user ? req.user.id : null;
        const post = await Post.findByPk(req.params.id, {
            include: [{ model: PostComment, as: 'comments', order: [['created_at', 'ASC']] }]
        });
        if (!post) return res.status(404).json({ error: 'Post not found' });
        let is_liked_by_me = false;
        let is_saved_by_me = false;
        if (currentUserId) {
            const like = await PostLike.findOne({ where: { user_id: currentUserId, post_id: post.id } });
            is_liked_by_me = !!like;
            const save = await SavedPost.findOne({ where: { user_id: currentUserId, post_id: post.id } });
            is_saved_by_me = !!save;
        }
        res.json({ ...post.toJSON(), is_liked_by_me, is_saved_by_me });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/community/posts
router.post('/community/posts', authenticateToken, async (req, res) => {
    try {
        const { title, content, image_url } = req.body;
        if (!title || !content) return res.status(400).json({ error: 'title and content are required' });
        // Lấy fullName của user từ DB
        const user = await User.findByPk(req.user.id, { attributes: ['fullName', 'email'] });
        const authorName = (user && user.fullName) ? user.fullName : req.user.email;
        const post = await Post.create({
            title, content,
            author: authorName,
            image_url: image_url || null,
            created_at: new Date(),
            likes: 0,
            user_id: req.user.id
        });
        res.status(201).json(post);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/community/posts/:id/like  — toggle like
router.post('/community/posts/:id/like', authenticateToken, async (req, res) => {
    try {
        const post = await Post.findByPk(req.params.id);
        if (!post) return res.status(404).json({ error: 'Post not found' });
        
        const existingLike = await PostLike.findOne({
            where: { user_id: req.user.id, post_id: post.id }
        });

        if (existingLike) {
            await existingLike.destroy();
            await post.decrement('likes');
            await post.reload();
            res.json({ isLiked: false, likesCount: post.likes });
        } else {
            await PostLike.create({ user_id: req.user.id, post_id: post.id });
            await post.increment('likes');
            await post.reload();
            res.json({ isLiked: true, likesCount: post.likes });
        }
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/community/posts/:id/comments
router.post('/community/posts/:id/comments', authenticateToken, async (req, res) => {
    try {
        const { content } = req.body;
        if (!content) return res.status(400).json({ error: 'content is required' });
        // Lấy fullName của user đăng nhập
        const user = await User.findByPk(req.user.id, { attributes: ['fullName', 'email'] });
        const authorName = (user && user.fullName) ? user.fullName : req.user.email;
        const comment = await PostComment.create({
            post_id: req.params.id,
            author: authorName,
            content,
            created_at: new Date(),
            user_id: req.user.id
        });
        res.status(201).json(comment);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/community/posts/:id/save  — toggle save/unsave
router.post('/community/posts/:id/save', authenticateToken, async (req, res) => {
    try {
        const post = await Post.findByPk(req.params.id);
        if (!post) return res.status(404).json({ error: 'Post not found' });

        const existing = await SavedPost.findOne({
            where: { user_id: req.user.id, post_id: post.id }
        });

        if (existing) {
            await existing.destroy();
            res.json({ isSaved: false, message: 'Post unsaved' });
        } else {
            await SavedPost.create({ user_id: req.user.id, post_id: post.id });
            res.json({ isSaved: true, message: 'Post saved' });
        }
    } catch (e) { res.status(500).json({ error: e.message }); }
});



// ─────────────────────────────────────────────
// USER SCOPED: FAVORITES
// ─────────────────────────────────────────────

// GET /api/favorites  — Trả kèm recipe title + image
router.get('/favorites', authenticateToken, async (req, res) => {
    try {
        const favs = await Favorite.findAll({
            where: { user_id: req.user.id },
            include: [{
                model: Recipe,
                attributes: recipeSummaryAttributes
            }]
        });
        res.json(favs);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/favorites/toggle
router.post('/favorites/toggle', authenticateToken, async (req, res) => {
    try {
        const { recipe_id } = req.body;
        if (!recipe_id) return res.status(400).json({ error: 'recipe_id is required' });
        const existing = await Favorite.findOne({ where: { user_id: req.user.id, recipe_id } });
        if (existing) {
            await existing.destroy();
            return res.json({ isFavorite: false, message: 'Removed from favorites' });
        } else {
            await Favorite.create({ user_id: req.user.id, recipe_id });
            return res.json({ isFavorite: true, message: 'Added to favorites' });
        }
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/favorites/check/:recipeId  — Kiểm tra 1 recipe có trong favorites không
router.get('/favorites/check/:recipeId', authenticateToken, async (req, res) => {
    try {
        const fav = await Favorite.findOne({
            where: { user_id: req.user.id, recipe_id: req.params.recipeId }
        });
        res.json({ isFavorite: !!fav });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// ─────────────────────────────────────────────
// USER SCOPED: SHOPPING LIST
// ─────────────────────────────────────────────

// GET /api/shopping-list
router.get('/shopping-list', authenticateToken, async (req, res) => {
    try {
        const list = await ShoppingList.findOne({
            where: { user_id: req.user.id },
            include: [{ model: ShoppingListItem, as: 'items' }]
        });
        res.json(list || { items: [] });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/shopping-list/sync  — Replace toàn bộ danh sách
router.post('/shopping-list/sync', authenticateToken, async (req, res) => {
    try {
        const { items } = req.body;
        if (!Array.isArray(items)) return res.status(400).json({ error: 'items must be an array' });

        let list = await ShoppingList.findOne({ where: { user_id: req.user.id } });
        if (!list) list = await ShoppingList.create({ user_id: req.user.id });

        await ShoppingListItem.destroy({ where: { shopping_list_id: list.id } });

        if (items.length > 0) {
            const mappedItems = items.map(it => ({
                shopping_list_id: list.id,
                ingredient_name: it.ingredient_name || 'Unknown',
                quantity: it.quantity || 1,
                unit: it.unit || '',
                checked: it.checked || false,
                price: it.price || 0
            }));
            await ShoppingListItem.bulkCreate(mappedItems);
        }

        res.json({ message: 'Shopping list synced successfully', count: items.length });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/shopping-list/items  — Thêm từng item (không xóa list cũ)
router.post('/shopping-list/items', authenticateToken, async (req, res) => {
    try {
        const { ingredient_name, quantity, unit, price } = req.body;
        if (!ingredient_name) return res.status(400).json({ error: 'ingredient_name is required' });

        let list = await ShoppingList.findOne({ where: { user_id: req.user.id } });
        if (!list) list = await ShoppingList.create({ user_id: req.user.id });

        // Kiểm tra duplicate — nếu đã có thì merge quantity
        const existing = await ShoppingListItem.findOne({
            where: { shopping_list_id: list.id, ingredient_name }
        });

        if (existing) {
            existing.quantity += (quantity || 1);
            if (price !== undefined) existing.price = price;
            await existing.save();
            return res.json(existing);
        }

        const item = await ShoppingListItem.create({
            shopping_list_id: list.id,
            ingredient_name,
            quantity: quantity || 1,
            unit: unit || '',
            checked: false,
            price: price || 0
        });
        res.status(201).json(item);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// ─────────────────────────────────────────────
// USER SCOPED: NOTIFICATIONS
// ─────────────────────────────────────────────

// GET /api/notifications
router.get('/notifications', authenticateToken, async (req, res) => {
    try {
        const notifs = await Notification.findAll({
            where: { user_id: req.user.id },
            order: [['created_at', 'DESC']]
        });
        res.json(notifs);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/notifications/:id/read
router.post('/notifications/:id/read', authenticateToken, async (req, res) => {
    try {
        const notif = await Notification.findOne({ where: { id: req.params.id, user_id: req.user.id } });
        if (!notif) return res.status(404).json({ error: 'Notification not found' });
        notif.isRead = true;
        await notif.save();
        res.json(notif);
    } catch (e) { res.status(500).json({ error: e.message }); }
});


// PATCH /api/shopping-list/items/:id  — Cập nhật 1 item (checked hoặc quantity)
router.patch('/shopping-list/items/:id', authenticateToken, async (req, res) => {
    try {
        const { quantity, checked, price } = req.body;
        // Chỉ cho update item thuộc list của user hiện tại
        const list = await ShoppingList.findOne({ where: { user_id: req.user.id } });
        if (!list) return res.status(404).json({ error: 'Shopping list not found' });

        const item = await ShoppingListItem.findOne({
            where: { id: req.params.id, shopping_list_id: list.id }
        });
        if (!item) return res.status(404).json({ error: 'Item not found or not authorized' });

        if (quantity !== undefined) item.quantity = quantity;
        if (checked  !== undefined) item.checked  = checked;
        if (price !== undefined)    item.price    = price;
        await item.save();
        res.json(item);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// DELETE /api/shopping-list/items/:id  — Xóa 1 item
router.delete('/shopping-list/items/:id', authenticateToken, async (req, res) => {
    try {
        const list = await ShoppingList.findOne({ where: { user_id: req.user.id } });
        if (!list) return res.status(404).json({ error: 'Shopping list not found' });

        const deleted = await ShoppingListItem.destroy({
            where: { id: req.params.id, shopping_list_id: list.id }
        });
        if (!deleted) return res.status(404).json({ error: 'Item not found or not authorized' });
        res.json({ message: 'Item deleted' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});



// ─────────────────────────────────────────────
// PROFILE STATS
// ─────────────────────────────────────────────
router.get('/profile/stats', authenticateToken, async (req, res) => {
    try {
        const postsCount     = await Post.count({ where: { user_id: req.user.id } });
        const reviewsCount   = await Review.count({ where: { user_id: req.user.id } });
        const favoritesCount = await Favorite.count({ where: { user_id: req.user.id } });
        res.json({ posts: postsCount, reviews: reviewsCount, favorites: favoritesCount });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// ─────────────────────────────────────────────
// ORDERS (Server-side persistence)
// ─────────────────────────────────────────────

// GET /api/orders — Lấy danh sách đơn hàng của user
router.get('/orders', authenticateToken, async (req, res) => {
    try {
        const orders = await Order.findAll({
            where: { user_id: req.user.id },
            order: [['created_at', 'DESC']]
        });
        res.json(orders);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/orders/:id — Chi tiết 1 đơn hàng
router.get('/orders/:id', authenticateToken, async (req, res) => {
    try {
        const order = await Order.findOne({
            where: { id: req.params.id, user_id: req.user.id }
        });
        if (!order) return res.status(404).json({ error: 'Order not found' });
        res.json(order);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/orders — Tạo đơn hàng mới
router.post('/orders', authenticateToken, async (req, res) => {
    try {
        const { customerName, phone, address, totalPrice, shippingFee, itemsSummary, paymentMethod, note } = req.body;

        if (!customerName || !phone || !address) {
            return res.status(400).json({ error: 'customerName, phone, address are required' });
        }

        const order = await Order.create({
            user_id: req.user.id,
            customerName,
            phone,
            address,
            totalPrice: totalPrice || 0,
            shippingFee: shippingFee || 0,
            itemsSummary: itemsSummary || '',
            status: 'Chờ xác nhận',
            paymentMethod: paymentMethod || 'COD',
            note: note || null
        });

        res.status(201).json(order);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// PATCH /api/orders/:id/cancel — Hủy đơn hàng
router.patch('/orders/:id/cancel', authenticateToken, async (req, res) => {
    try {
        const order = await Order.findOne({
            where: { id: req.params.id, user_id: req.user.id }
        });
        if (!order) return res.status(404).json({ error: 'Order not found' });

        // Chỉ cho hủy khi ở trạng thái "Chờ xác nhận"
        if (order.status !== 'Chờ xác nhận') {
            return res.status(400).json({ error: 'Chỉ có thể hủy đơn ở trạng thái "Chờ xác nhận"' });
        }

        order.status = 'Đã hủy';
        order.cancelReason = req.body.reason || null;
        order.cancelledAt = new Date();
        await order.save();

        res.json(order);
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// ─────────────────────────────────────────────
// AI CHATBOT (Groq + Gemini Fallback) — Tích hợp AI-1, AI-2, AI-3
// ─────────────────────────────────────────────
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const Groq = require('groq-sdk');
const GROQ_API_KEY = process.env.GROQ_API_KEY || '';
const groq = new Groq({ apiKey: GROQ_API_KEY });

async function buildSystemPrompt(userId) {
    const allRecipes = await Recipe.findAll({
        include: [
            { model: Category },
            { model: Ingredient, as: 'ingredients', through: { attributes: ['quantity', 'unit'] } },
            { model: NutritionFact, as: 'nutrition' }
        ]
    });
    const recipeContext = allRecipes.map(r => {
        const plain = r.get({ plain: true });
        const ings = (plain.ingredients || []).map(i => `${i.name} (${i.RecipeIngredient?.quantity || ''} ${i.RecipeIngredient?.unit || ''})`).join(', ');
        const nutri = plain.nutrition ? `Calo: ${plain.nutrition.calories || '?'}, Protein: ${plain.nutrition.protein || '?'}g, Fat: ${plain.nutrition.fat || '?'}g, Carb: ${plain.nutrition.carbs || '?'}g` : '';
        return `- ${plain.title} (${plain.difficulty || '?'}, ${plain.cook_time || '?'} phut): [${ings}]. ${nutri}`;
    }).join('\n');
    let favContext = '';
    try {
        const favs = await Favorite.findAll({ where: { user_id: userId }, include: [{ model: Recipe }] });
        if (favs.length > 0) favContext = '\nMon yeu thich: ' + favs.map(f => f.Recipe?.title).filter(Boolean).join(', ');
    } catch(e) {}
    return `Ban la "Chef AI" — tro ly dau bep thong minh trong ung dung CookApp. Ban noi tieng Viet, than thien, vui ve, dung emoji.
Ban co 3 kha nang: 1) Goi y mon an theo so thich 2) Tim mon tu nguyen lieu co san 3) Phan tich dinh duong.
Danh sach cong thuc:\n${recipeContext}${favContext}
Quy tac: Tra loi tieng Viet, ngan gon, dung bullet points. Uu tien mon CO TRONG danh sach.`;
}

async function chatWithGroq(systemPrompt, message, history) {
    const msgs = [{ role: 'system', content: systemPrompt }];
    (history || []).forEach(h => msgs.push({ role: h.role === 'user' ? 'user' : 'assistant', content: h.content }));
    msgs.push({ role: 'user', content: message });
    const c = await groq.chat.completions.create({ messages: msgs, model: 'llama-3.3-70b-versatile', temperature: 0.7, max_tokens: 1024 });
    return c.choices[0]?.message?.content || 'Xin loi, toi khong hieu.';
}

async function chatWithGemini(systemPrompt, message, history) {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    const h = (history || []).map(x => ({ role: x.role === 'user' ? 'user' : 'model', parts: [{ text: x.content }] }));
    const chat = model.startChat({ history: [
        { role: 'user', parts: [{ text: systemPrompt }] },
        { role: 'model', parts: [{ text: 'Vang, toi la Chef AI! 🍳' }] }, ...h
    ]});
    const result = await chat.sendMessage(message);
    return result.response.text();
}

router.post('/chat', authenticateToken, async (req, res) => {
    try {
        const { message, history } = req.body;
        if (!message) return res.status(400).json({ error: 'Missing message' });
        const systemPrompt = await buildSystemPrompt(req.user.id);
        let reply = '';
        // Try Groq first
        try {
            if (GROQ_API_KEY) {
                reply = await chatWithGroq(systemPrompt, message, history);
            } else { throw new Error('No Groq key configured'); }
        } catch (groqErr) {
            console.log('Groq failed:', groqErr.message, '-> trying Gemini');
            try { reply = await chatWithGemini(systemPrompt, message, history); }
            catch (geminiErr) { return res.status(500).json({ error: 'AI dang ban, vui long thu lai!' }); }
        }
        res.json({ reply });
    } catch (e) { res.status(500).json({ error: 'Loi AI: ' + e.message }); }
});

// ─────────────────────────────────────────────
// HEALTH CHECK
// ─────────────────────────────────────────────
router.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

module.exports = router;

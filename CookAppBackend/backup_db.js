/**
 * backup_db.js — Export toàn bộ database ra 1 file JSON duy nhất
 * Chạy: node backup_db.js
 * Output: backup_<timestamp>.json
 */
const fs = require('fs');
const path = require('path');
const {
    sequelize, Category, DietType, Ingredient, Recipe, RecipeStep,
    RecipeIngredient, RecipeCategory, RecipeDietType, NutritionFact,
    Review, Post, PostComment, User, Favorite, ShoppingList,
    ShoppingListItem, Notification, PostLike, StoreProduct,
    SavedPost, Order
} = require('./models');

async function backupDatabase() {
    try {
        console.log('📦 Đang export database...\n');

        const backup = {
            _meta: {
                created_at: new Date().toISOString(),
                app: 'CookApp Backend',
                version: '1.0',
                description: 'Full database backup — chạy node restore_db.js để khôi phục'
            },
            users: await User.findAll({ raw: true }),
            categories: await Category.findAll({ raw: true }),
            diet_types: await DietType.findAll({ raw: true }),
            ingredients: await Ingredient.findAll({ raw: true }),
            recipes: await Recipe.findAll({ raw: true }),
            recipe_steps: await RecipeStep.findAll({ raw: true }),
            recipe_ingredients: await RecipeIngredient.findAll({ raw: true }),
            recipe_categories: await RecipeCategory.findAll({ raw: true }),
            recipe_diet_types: await RecipeDietType.findAll({ raw: true }),
            nutrition_facts: await NutritionFact.findAll({ raw: true }),
            reviews: await Review.findAll({ raw: true }),
            posts: await Post.findAll({ raw: true }),
            post_comments: await PostComment.findAll({ raw: true }),
            favorites: await Favorite.findAll({ raw: true }),
            shopping_lists: await ShoppingList.findAll({ raw: true }),
            shopping_list_items: await ShoppingListItem.findAll({ raw: true }),
            notifications: await Notification.findAll({ raw: true }),
            post_likes: await PostLike.findAll({ raw: true }),
            store_products: await StoreProduct.findAll({ raw: true }),
            saved_posts: await SavedPost.findAll({ raw: true }),
            orders: await Order.findAll({ raw: true }),
        };

        // Thống kê
        console.log('📊 THỐNG KÊ DỮ LIỆU:');
        console.log('─'.repeat(40));
        for (const [key, value] of Object.entries(backup)) {
            if (key === '_meta') continue;
            console.log(`  📁 ${key}: ${value.length} bản ghi`);
        }
        console.log('─'.repeat(40));

        // Lưu file
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
        const filename = `backup_${timestamp}.json`;
        const filepath = path.join(__dirname, filename);
        
        fs.writeFileSync(filepath, JSON.stringify(backup, null, 2), 'utf8');
        
        const fileSizeMB = (fs.statSync(filepath).size / (1024 * 1024)).toFixed(2);
        
        console.log(`\n✅ BACKUP THÀNH CÔNG!`);
        console.log(`📄 File: ${filepath}`);
        console.log(`💾 Dung lượng: ${fileSizeMB} MB`);
        console.log(`\n💡 Để khôi phục: node restore_db.js ${filename}`);
        
        process.exit(0);
    } catch (err) {
        console.error('❌ Backup thất bại:', err);
        process.exit(1);
    }
}

backupDatabase();

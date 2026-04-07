/**
 * restore_db.js — Khôi phục database từ file backup JSON
 * Chạy: node restore_db.js backup_2026-04-07T02-11-34.json
 * ⚠️ SẼ XÓA TOÀN BỘ DỮ LIỆU HIỆN TẠI VÀ THAY BẰNG DỮ LIỆU TRONG FILE BACKUP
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

async function restoreDatabase() {
    const backupFile = process.argv[2];
    
    if (!backupFile) {
        console.error('❌ Thiếu tên file backup!');
        console.error('📖 Cách dùng: node restore_db.js <tên_file_backup.json>');
        console.error('📖 Ví dụ:     node restore_db.js backup_2026-04-07T02-11-34.json');
        process.exit(1);
    }

    const filepath = path.resolve(__dirname, backupFile);
    if (!fs.existsSync(filepath)) {
        console.error(`❌ Không tìm thấy file: ${filepath}`);
        process.exit(1);
    }

    try {
        console.log(`📦 Đang đọc file backup: ${backupFile}...\n`);
        const backup = JSON.parse(fs.readFileSync(filepath, 'utf8'));

        console.log(`📅 Backup được tạo lúc: ${backup._meta?.created_at || 'Không rõ'}`);
        console.log('');

        // Xóa và tạo lại toàn bộ bảng
        console.log('🗑️  Xóa toàn bộ database cũ...');
        await sequelize.sync({ force: true });
        console.log('✅ Database đã được reset.\n');

        // Khôi phục theo đúng thứ tự dependency (bảng cha trước, bảng con sau)
        const tables = [
            { name: 'users',              model: User,             data: backup.users },
            { name: 'categories',         model: Category,         data: backup.categories },
            { name: 'diet_types',         model: DietType,         data: backup.diet_types },
            { name: 'ingredients',        model: Ingredient,       data: backup.ingredients },
            { name: 'recipes',            model: Recipe,           data: backup.recipes },
            { name: 'recipe_steps',       model: RecipeStep,       data: backup.recipe_steps },
            { name: 'recipe_ingredients', model: RecipeIngredient,  data: backup.recipe_ingredients },
            { name: 'recipe_categories',  model: RecipeCategory,   data: backup.recipe_categories },
            { name: 'recipe_diet_types',  model: RecipeDietType,   data: backup.recipe_diet_types },
            { name: 'nutrition_facts',    model: NutritionFact,    data: backup.nutrition_facts },
            { name: 'reviews',            model: Review,           data: backup.reviews },
            { name: 'posts',              model: Post,             data: backup.posts },
            { name: 'post_comments',      model: PostComment,      data: backup.post_comments },
            { name: 'favorites',          model: Favorite,         data: backup.favorites },
            { name: 'shopping_lists',     model: ShoppingList,     data: backup.shopping_lists },
            { name: 'shopping_list_items',model: ShoppingListItem, data: backup.shopping_list_items },
            { name: 'notifications',      model: Notification,     data: backup.notifications },
            { name: 'post_likes',         model: PostLike,         data: backup.post_likes },
            { name: 'store_products',     model: StoreProduct,     data: backup.store_products },
            { name: 'saved_posts',        model: SavedPost,        data: backup.saved_posts },
            { name: 'orders',             model: Order,            data: backup.orders },
        ];

        console.log('📥 Đang khôi phục dữ liệu...');
        console.log('─'.repeat(40));

        for (const table of tables) {
            if (table.data && table.data.length > 0) {
                await table.model.bulkCreate(table.data, { ignoreDuplicates: true });
                console.log(`  ✅ ${table.name}: ${table.data.length} bản ghi`);
            } else {
                console.log(`  ⏭️  ${table.name}: 0 bản ghi (bỏ qua)`);
            }
        }

        console.log('─'.repeat(40));
        console.log(`\n🎉 KHÔI PHỤC THÀNH CÔNG từ file: ${backupFile}`);
        console.log('💡 Restart server nếu cần: npm run dev');
        
        process.exit(0);
    } catch (err) {
        console.error('❌ Khôi phục thất bại:', err);
        process.exit(1);
    }
}

restoreDatabase();

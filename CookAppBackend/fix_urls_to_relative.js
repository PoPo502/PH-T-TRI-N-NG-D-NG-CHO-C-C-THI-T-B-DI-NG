/**
 * fix_urls_to_relative.js
 * Chuyển toàn bộ URL dạng http://10.0.2.2:3000/... hoặc http://192.168.x.x:3000/...
 * thành relative path (e.g. /videos/thumbnails/xxx.jpg)
 * để middleware urlRewriter tự ghép IP đúng theo request host.
 */
require('dotenv').config();
const { Recipe } = require('./models');

async function fixUrls() {
    try {
        const recipes = await Recipe.findAll();
        let updated = 0;

        for (const recipe of recipes) {
            let changed = false;

            // Fix image_url
            if (recipe.image_url) {
                const newUrl = toRelative(recipe.image_url);
                if (newUrl !== recipe.image_url) {
                    recipe.image_url = newUrl;
                    changed = true;
                }
            }

            // Fix video_url
            if (recipe.video_url) {
                const newUrl = toRelative(recipe.video_url);
                if (newUrl !== recipe.video_url) {
                    recipe.video_url = newUrl;
                    changed = true;
                }
            }

            // Fix video_thumbnail_url
            if (recipe.video_thumbnail_url) {
                const newUrl = toRelative(recipe.video_thumbnail_url);
                if (newUrl !== recipe.video_thumbnail_url) {
                    recipe.video_thumbnail_url = newUrl;
                    changed = true;
                }
            }

            if (changed) {
                await recipe.save();
                updated++;
                console.log(`✅ Recipe ${recipe.id} (${recipe.title})`);
                console.log(`   image_url: ${recipe.image_url}`);
                console.log(`   video_url: ${recipe.video_url}`);
            }
        }

        console.log(`\n🎉 Đã cập nhật ${updated}/${recipes.length} recipes thành relative path.`);
        console.log('💡 Middleware urlRewriter sẽ tự ghép IP đúng khi API trả response.');
        process.exit(0);
    } catch (err) {
        console.error('❌ Lỗi:', err);
        process.exit(1);
    }
}

/**
 * Chuyển absolute URL thành relative path.
 * http://10.0.2.2:3000/videos/xxx.mp4 → /videos/xxx.mp4
 * http://192.168.42.121:3000/videos/thumbnails/xxx.jpg → /videos/thumbnails/xxx.jpg
 * https://youtube.com/... → giữ nguyên (URL bên ngoài)
 */
function toRelative(url) {
    if (!url) return url;
    
    // Chỉ xử lý URL trỏ đến server local (10.0.2.2 hoặc 192.168.x.x)
    const localPattern = /^https?:\/\/(10\.0\.2\.2|192\.168\.\d+\.\d+|localhost)(:\d+)?/;
    const match = url.match(localPattern);
    
    if (match) {
        // Lấy phần path sau host:port
        return url.replace(match[0], '');
    }
    
    return url; // Giữ nguyên URL bên ngoài (YouTube, Unsplash, etc.)
}

fixUrls();

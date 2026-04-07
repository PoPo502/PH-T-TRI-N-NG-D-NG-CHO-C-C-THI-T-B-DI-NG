const { Sequelize } = require('sequelize');
const fs = require('fs');
const path = require('path');

const s = new Sequelize({ dialect: 'sqlite', storage: './database.sqlite', logging: false });
const imgDir = path.join(__dirname, 'public', 'images', 'store');

(async () => {
    const files = fs.readdirSync(imgDir);
    
    // Map: filename "store_ID.ext" -> { id, url }
    for (const file of files) {
        const match = file.match(/^store_(\d+)\.(jpg|jpeg|png|webp)$/i);
        if (!match) continue;
        
        const productId = parseInt(match[1]);
        const imageUrl = '/images/store/' + file;
        
        await s.query('UPDATE store_products SET image_url = ? WHERE id = ?', {
            replacements: [imageUrl, productId]
        });
        console.log(`ID ${productId} -> ${imageUrl}`);
    }
    
    // Also check for product ID 14 (Trứng gà) - might not have image
    const [missing] = await s.query("SELECT id, ingredient_name, image_url FROM store_products WHERE image_url LIKE '%ui-avatars%' OR image_url LIKE '%unsplash%'");
    if (missing.length > 0) {
        console.log('\nStill missing real images:', missing);
    } else {
        console.log('\nAll products now have local images!');
    }
    
    process.exit(0);
})();

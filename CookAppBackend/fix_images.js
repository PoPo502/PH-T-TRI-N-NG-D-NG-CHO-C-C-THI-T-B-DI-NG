const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const imgDir = path.join(__dirname, 'public', 'images', 'store');
const db = new sqlite3.Database(path.join(__dirname, 'database.sqlite'));

db.all('SELECT id, ingredient_name FROM store_products', [], (err, rows) => {
    if (err) return console.error(err);
    rows.forEach(row => {
        const localFile = 'store_' + row.id + '.jpg';
        const absolutePath = path.join(imgDir, localFile);
        let finalUrl = '';
        
        if (fs.existsSync(absolutePath)) {
            finalUrl = '/images/store/' + localFile;
        } else {
            // Safe fallback image (generic shopping basket or food pattern)
            finalUrl = 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80';
        }
        
        db.run('UPDATE store_products SET image_url = ? WHERE id = ?', [finalUrl, row.id]);
    });
});

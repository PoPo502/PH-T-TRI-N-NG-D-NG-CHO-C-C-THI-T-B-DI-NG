const fs = require('fs');
const https = require('https');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const imgDir = path.join(__dirname, 'public', 'images', 'store');
if (!fs.existsSync(imgDir)) {
    fs.mkdirSync(imgDir, { recursive: true });
}

const db = new sqlite3.Database(path.join(__dirname, 'database.sqlite'));

db.all('SELECT id, ingredient_name, image_url FROM store_products', [], (err, rows) => {
    if (err) return console.error(err);
    rows.forEach(row => {
        if (!row.image_url.startsWith('http')) return;
        
        let urlObj;
        try {
            urlObj = new URL(row.image_url);
        } catch(e) { return; }
        
        const ext = path.extname(urlObj.pathname) || '.jpg';
        const filename = 'store_' + row.id + ext;
        const filePath = path.join(imgDir, filename);
        
        const options = {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
                'Referer': 'https://www.bachhoaxanh.com/',
                'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8'
            }
        };

        https.get(row.image_url, options, (res) => {
            if (res.statusCode === 200 || res.statusCode === 301 || res.statusCode === 302) {
                let actualRes = res;
                if(res.statusCode === 301 || res.statusCode === 302) {
                     // handle redirect? Let's hope no redirect for static cdn.
                     const loc = res.headers.location;
                     if(loc) {
                        https.get(loc, options, (res2) => {
                            if(res2.statusCode==200) {
                                const file = fs.createWriteStream(filePath);
                                res2.pipe(file);
                                file.on('finish', () => { file.close(); updateDb(row.id, filename, row.ingredient_name); });
                            }
                        });
                     }
                     return;
                }
                const file = fs.createWriteStream(filePath);
                res.pipe(file);
                file.on('finish', () => {
                    file.close();
                    updateDb(row.id, filename, row.ingredient_name);
                });
            } else {
                console.log('Failed to download ' + row.ingredient_name + ': ' + res.statusCode);
            }
        }).on('error', (err) => {
            console.error('Error downloading ' + row.ingredient_name + ': ' + err.message);
        });
    });
});

function updateDb(id, filename, name) {
    const newUrl = '/images/store/' + filename;
    db.run('UPDATE store_products SET image_url = ? WHERE id = ?', [newUrl, id], (err) => {
        if(!err) console.log('Downloaded and linked ' + name);
    });
}

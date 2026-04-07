const { Sequelize } = require('sequelize');
const fs = require('fs');
const s = new Sequelize({ dialect: 'sqlite', storage: './database.sqlite', logging: false });
(async () => {
    const [cols] = await s.query("PRAGMA table_info(orders)");
    let out = 'COLUMNS: ' + cols.map(c => c.name).join(', ') + '\n\n';
    const [orders] = await s.query("SELECT * FROM orders ORDER BY id DESC LIMIT 3");
    orders.forEach(o => { out += JSON.stringify(o, null, 2) + '\n\n'; });
    fs.writeFileSync('orders_debug.txt', out);
    console.log('Done -> orders_debug.txt');
    process.exit(0);
})();

const { Sequelize } = require('sequelize');
const s = new Sequelize({ dialect: 'sqlite', storage: './database.sqlite', logging: false });

(async () => {
    // Check what stores exist
    const [stores] = await s.query("SELECT DISTINCT store_name, COUNT(*) as cnt FROM store_products GROUP BY store_name");
    console.log('Before:', stores);

    // Delete all non-WinMart products
    await s.query("DELETE FROM store_products WHERE store_name != 'WinMart'");

    // Verify
    const [after] = await s.query("SELECT DISTINCT store_name, COUNT(*) as cnt FROM store_products GROUP BY store_name");
    console.log('After:', after);

    process.exit(0);
})();

const { Sequelize } = require('sequelize');
const sequelize = new Sequelize({ dialect: 'sqlite', storage: './database.sqlite', logging: false });

(async () => {
    await sequelize.query(`UPDATE store_products SET ingredient_name = 'Ớt' WHERE id IN (6, 7)`);
    const [rows] = await sequelize.query(`SELECT id, ingredient_name FROM store_products WHERE id IN (6, 7)`);
    console.log('Fixed:', rows);
    process.exit(0);
})();

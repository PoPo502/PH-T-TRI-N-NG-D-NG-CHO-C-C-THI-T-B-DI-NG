const { Sequelize } = require('sequelize');
const path = require('path');

const db = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, 'database.sqlite'),
  logging: false
});

async function main() {
  // Check columns
  const [cols] = await db.query("PRAGMA table_info(Recipes)");
  console.log("=== COLUMNS ===");
  console.log(cols.map(c => c.name).join(", "));

  // Check recipes
  const [rows] = await db.query("SELECT id, title FROM Recipes ORDER BY id");
  console.log("\n=== RECIPES ===");
  rows.forEach(r => console.log(`ID ${r.id}: ${r.title}`));

  process.exit(0);
}

main().catch(e => { console.error(e.message); process.exit(1); });

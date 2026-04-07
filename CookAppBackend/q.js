const { Recipe, RecipeStep } = require('./models');
(async () => {
    const recipes = await Recipe.findAll({ 
        where: { title: { [require('sequelize').Op.like]: '%đậu hũ%' } },
        include: [{ model: RecipeStep, as: 'steps' }]
    });
    console.log(JSON.stringify(recipes, null, 2));
    process.exit(0);
})();

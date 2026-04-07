const { Recipe, RecipeStep } = require('./models');
(async () => {
    const recipes = await Recipe.findAll({ 
        where: { 
            title: { [require('sequelize').Op.or]: [{ [require('sequelize').Op.like]: '%gà xào%' }, { [require('sequelize').Op.like]: '%đậu phụ%' }] } 
        }, 
        include: [{ model: RecipeStep, as: 'steps' }] 
    });
    recipes.forEach(r => {
        console.log(`\nRecipe: ${r.title}`);
        if(r.steps) {
            r.steps.forEach(s => {
                console.log(`Step ${s.step_number}: [timer: ${s.timer_seconds}] ${s.instruction}`);
            });
        }
    });
    process.exit(0);
})();

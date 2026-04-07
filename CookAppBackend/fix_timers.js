require('dotenv').config();
const { RecipeStep } = require('./models');

(async () => {
    try {
        await RecipeStep.update({timer_seconds: 20}, {where: {recipe_id: 1, step_number: 1}});
        await RecipeStep.update({timer_seconds: 0}, {where: {recipe_id: 1, step_number: 2}});
        await RecipeStep.update({timer_seconds: 600}, {where: {recipe_id: 1, step_number: 3}});
        await RecipeStep.update({timer_seconds: 0}, {where: {recipe_id: 1, step_number: 4}});
        await RecipeStep.update({timer_seconds: 300}, {where: {recipe_id: 1, step_number: 5}});
        await RecipeStep.update({timer_seconds: 30}, {where: {recipe_id: 1, step_number: 6}});
        await RecipeStep.update({timer_seconds: 75}, {where: {recipe_id: 1, step_number: 7}});

        console.log('✅ Success updating timers for Recipe 1');
        process.exit(0);
    } catch(e) { console.error(e); process.exit(1); }
})();

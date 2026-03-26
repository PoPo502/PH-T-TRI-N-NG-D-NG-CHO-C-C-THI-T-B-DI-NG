const sequelize = require('../config/database');

const Category = require('./Category');
const DietType = require('./DietType');
const Ingredient = require('./Ingredient');
const Recipe = require('./Recipe');
const RecipeStep = require('./RecipeStep');
const RecipeIngredient = require('./RecipeIngredient');
const NutritionFact = require('./NutritionFact');
const Review = require('./Review');
const Post = require('./Post');
const PostComment = require('./PostComment');

// Define Relationships

// Recipe <-> Category
Category.hasMany(Recipe, { foreignKey: 'category_id' });
Recipe.belongsTo(Category, { foreignKey: 'category_id' });

// Recipe <-> DietType
DietType.hasMany(Recipe, { foreignKey: 'diet_type_id' });
Recipe.belongsTo(DietType, { foreignKey: 'diet_type_id' });

// Recipe <-> RecipeStep (1-N)
Recipe.hasMany(RecipeStep, { foreignKey: 'recipe_id', as: 'steps' });
RecipeStep.belongsTo(Recipe, { foreignKey: 'recipe_id' });

// Recipe <-> NutritionFact (1-1)
Recipe.hasOne(NutritionFact, { foreignKey: 'recipe_id', as: 'nutrition' });
NutritionFact.belongsTo(Recipe, { foreignKey: 'recipe_id' });

// Recipe <-> Review (1-N)
Recipe.hasMany(Review, { foreignKey: 'recipe_id', as: 'reviews' });
Review.belongsTo(Recipe, { foreignKey: 'recipe_id' });

// Recipe <-> Ingredient (M-N through RecipeIngredient)
Recipe.belongsToMany(Ingredient, { through: RecipeIngredient, foreignKey: 'recipe_id', as: 'ingredients' });
Ingredient.belongsToMany(Recipe, { through: RecipeIngredient, foreignKey: 'ingredient_id' });

// Post <-> PostComment (1-N)
Post.hasMany(PostComment, { foreignKey: 'post_id', as: 'comments' });
PostComment.belongsTo(Post, { foreignKey: 'post_id' });

module.exports = {
    sequelize,
    Category,
    DietType,
    Ingredient,
    Recipe,
    RecipeStep,
    RecipeIngredient,
    NutritionFact,
    Review,
    Post,
    PostComment
};

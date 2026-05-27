const sequelize = require('../config/database');

const Category = require('./Category');
const DietType = require('./DietType');
const Ingredient = require('./Ingredient');
const Recipe = require('./Recipe');
const RecipeStep = require('./RecipeStep');
const RecipeIngredient = require('./RecipeIngredient');
const RecipeCategory = require('./RecipeCategory');
const RecipeDietType = require('./RecipeDietType');
const NutritionFact = require('./NutritionFact');
const Review = require('./Review');
const Post = require('./Post');
const PostComment = require('./PostComment');
const User = require('./User');
const Favorite = require('./Favorite');
const ShoppingList = require('./ShoppingList');
const ShoppingListItem = require('./ShoppingListItem');
const Notification = require('./Notification');
const PostLike = require('./PostLike');
const StoreProduct = require('./StoreProduct');
const SavedPost = require('./SavedPost');
const Order = require('./Order');

// File nay tap trung khai bao association Sequelize cho toan backend.
// Phan tim kiem/loc cong thuc dung nhieu nhat cac quan he Recipe, Category,
// DietType, Ingredient, RecipeStep va NutritionFact.

// Recipe <-> Category (many-to-many through RecipeCategory).
// Mot cong thuc co the thuoc nhieu danh muc, va mot danh muc co nhieu cong thuc.
Recipe.belongsToMany(Category, { through: RecipeCategory, foreignKey: 'recipe_id', as: 'categories' });
Category.belongsToMany(Recipe, { through: RecipeCategory, foreignKey: 'category_id' });

// Giu quan he 1-N cu qua cot category_id de tuong thich nguoc voi du lieu/API cu.
Category.hasMany(Recipe, { foreignKey: 'category_id', as: 'primaryRecipes' });
Recipe.belongsTo(Category, { foreignKey: 'category_id' });

// Recipe <-> DietType (many-to-many through RecipeDietType).
// Quan he nay phuc vu loc diet_or va diet_and trong GET /api/recipes.
Recipe.belongsToMany(DietType, { through: RecipeDietType, foreignKey: 'recipe_id', as: 'dietTypes' });
DietType.belongsToMany(Recipe, { through: RecipeDietType, foreignKey: 'diet_type_id' });

// Giu quan he 1-N cu qua cot diet_type_id neu database cu van con cot nay.
DietType.hasMany(Recipe, { foreignKey: 'diet_type_id', as: 'primaryRecipes' });
Recipe.belongsTo(DietType, { foreignKey: 'diet_type_id', as: 'primaryDietType' });

// Recipe -> RecipeStep (1-N), dung cho man hinh chi tiet cong thuc.
Recipe.hasMany(RecipeStep, { foreignKey: 'recipe_id', as: 'steps' });
RecipeStep.belongsTo(Recipe, { foreignKey: 'recipe_id' });

// Recipe -> NutritionFact (1-1), dung de tra thong tin dinh duong.
Recipe.hasOne(NutritionFact, { foreignKey: 'recipe_id', as: 'nutrition' });
NutritionFact.belongsTo(Recipe, { foreignKey: 'recipe_id' });

// Recipe -> Review (1-N), dung cho module danh gia cong thuc.
Recipe.hasMany(Review, { foreignKey: 'recipe_id', as: 'reviews' });
Review.belongsTo(Recipe, { foreignKey: 'recipe_id' });

// Recipe <-> Ingredient (many-to-many through RecipeIngredient).
// Quan he nay dung cho chi tiet cong thuc va smart-fridge.
Recipe.belongsToMany(Ingredient, { through: RecipeIngredient, foreignKey: 'recipe_id', as: 'ingredients' });
Ingredient.belongsToMany(Recipe, { through: RecipeIngredient, foreignKey: 'ingredient_id' });

// Post -> PostComment (1-N), dung cho module community.
Post.hasMany(PostComment, { foreignKey: 'post_id', as: 'comments' });
PostComment.belongsTo(Post, { foreignKey: 'post_id' });

// ---------------------- User associations ----------------------

User.hasMany(Favorite, { foreignKey: 'user_id' });
Favorite.belongsTo(User, { foreignKey: 'user_id' });

Recipe.hasMany(Favorite, { foreignKey: 'recipe_id' });
Favorite.belongsTo(Recipe, { foreignKey: 'recipe_id' });

User.hasMany(Notification, { foreignKey: 'user_id' });
Notification.belongsTo(User, { foreignKey: 'user_id' });

User.hasOne(ShoppingList, { foreignKey: 'user_id' });
ShoppingList.belongsTo(User, { foreignKey: 'user_id' });

ShoppingList.hasMany(ShoppingListItem, { foreignKey: 'shopping_list_id', as: 'items' });
ShoppingListItem.belongsTo(ShoppingList, { foreignKey: 'shopping_list_id' });

User.hasMany(Review, { foreignKey: 'user_id' });
Review.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(Post, { foreignKey: 'user_id' });
Post.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(PostComment, { foreignKey: 'user_id' });
PostComment.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(PostLike, { foreignKey: 'user_id' });
PostLike.belongsTo(User, { foreignKey: 'user_id' });

Post.hasMany(PostLike, { foreignKey: 'post_id' });
PostLike.belongsTo(Post, { foreignKey: 'post_id' });

User.hasMany(SavedPost, { foreignKey: 'user_id' });
SavedPost.belongsTo(User, { foreignKey: 'user_id' });

Post.hasMany(SavedPost, { foreignKey: 'post_id' });
SavedPost.belongsTo(Post, { foreignKey: 'post_id' });

User.hasMany(Order, { foreignKey: 'user_id' });
Order.belongsTo(User, { foreignKey: 'user_id' });

module.exports = {
    sequelize,
    Category, DietType, Ingredient, Recipe, RecipeStep, RecipeIngredient,
    RecipeCategory, RecipeDietType, NutritionFact, Review, Post, PostComment, User,
    Favorite, ShoppingList, ShoppingListItem, Notification, PostLike, StoreProduct,
    SavedPost, Order
};

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

/**
 * RecipeIngredient model anh xa bang recipe_ingredients.
 *
 * Day la bang trung gian giua Recipe va Ingredient. Ngoai recipe_id va
 * ingredient_id, bang con luu quantity/unit de hien thi luong nguyen lieu
 * trong man hinh chi tiet va smart-fridge.
 */
const RecipeIngredient = sequelize.define('RecipeIngredient', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    // Khoa ngoai den cong thuc.
    recipe_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    // Khoa ngoai den nguyen lieu.
    ingredient_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    // So luong nguyen lieu can dung.
    quantity: {
        type: DataTypes.FLOAT
    },
    // Don vi tinh, vi du gram, ml, muong.
    unit: {
        type: DataTypes.STRING
    }
}, {
    timestamps: false,
    tableName: 'recipe_ingredients'
});

module.exports = RecipeIngredient;

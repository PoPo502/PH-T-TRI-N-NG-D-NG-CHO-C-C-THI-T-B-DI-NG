const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

/**
 * RecipeCategory model anh xa bang recipe_categories.
 *
 * Day la bang trung gian giua Recipe va Category. Chuc nang tim kiem/loc dung
 * quan he nay de loc cong thuc theo danh muc khi request co query category.
 */
const RecipeCategory = sequelize.define('RecipeCategory', {
    // Khoa ngoai den cong thuc.
    recipe_id: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },

    // Khoa ngoai den danh muc.
    category_id: {
        type: DataTypes.INTEGER,
        primaryKey: true
    }
}, {
    timestamps: false,
    tableName: 'recipe_categories'
});

module.exports = RecipeCategory;

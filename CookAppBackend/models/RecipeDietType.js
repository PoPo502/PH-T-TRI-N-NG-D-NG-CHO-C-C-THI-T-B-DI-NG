const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

/**
 * RecipeDietType model anh xa bang recipe_diet_types.
 *
 * Day la bang trung gian giua Recipe va DietType. Chuc nang GET /api/recipes
 * dung bang nay de loc:
 * - diet_or: cong thuc chi can co mot trong cac tag duoc chon.
 * - diet_and: cong thuc phai co tat ca tag duoc chon.
 */
const RecipeDietType = sequelize.define('RecipeDietType', {
    // Khoa ngoai den cong thuc.
    recipe_id: {
        type: DataTypes.INTEGER,
        references: {
            model: 'recipes',
            key: 'id'
        }
    },
    // Khoa ngoai den diet tag/nhom kieng di ung.
    diet_type_id: {
        type: DataTypes.INTEGER,
        references: {
            model: 'diet_types',
            key: 'id'
        }
    }
}, {
    timestamps: false,
    tableName: 'recipe_diet_types'
});

module.exports = RecipeDietType;

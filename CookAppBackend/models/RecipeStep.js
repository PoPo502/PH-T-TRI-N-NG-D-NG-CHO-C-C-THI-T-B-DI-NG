const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

/**
 * RecipeStep model anh xa bang recipe_steps.
 *
 * Moi dong la mot buoc nau cua cong thuc. Khi nguoi dung chon cong thuc tu
 * danh sach tim kiem, man hinh chi tiet goi API /api/recipes/:id/steps de
 * doc cac buoc nay theo step_number.
 */
const RecipeStep = sequelize.define('RecipeStep', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    // Khoa ngoai tro ve cong thuc cha.
    recipe_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    // Thu tu hien thi buoc nau.
    step_number: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    title: {
        type: DataTypes.STRING,
        allowNull: true
    },
    // Noi dung huong dan nau an cua buoc nay.
    instruction: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    timer_seconds: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    video_start_time: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
}, {
    timestamps: false,
    tableName: 'recipe_steps'
});

module.exports = RecipeStep;

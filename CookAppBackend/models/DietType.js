const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Bang diet_types luu cac tag che do an va kieng/di ung dung trong bo loc.
const DietType = sequelize.define('DietType', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    timestamps: false,
    tableName: 'diet_types'
});

module.exports = DietType;

const { DataTypes, Model }= require ('sequelize');
const sequelize = require('../database')

class User extends Model {}

User.init({
    uid:{
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },

    email: {
        type: DataTypes.STRING,
        unique : true,
        allowNull: false
    },

    passeword: {
        type: DataTypes.STRING,
        allowNull: false
    },

    name: {
        type: DataTypes.STRING,
        allowNull: false
    }


}, {sequelize, modelName : 'User'});


module.exports = User;
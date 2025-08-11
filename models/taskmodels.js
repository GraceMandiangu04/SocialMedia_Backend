const { DataTypes, Model }= require ('sequelize');
const sequelize = require('../database')

class Task extends Model{}

Task.init({
    taskUid:{
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },

    description:{
        type: DataTypes.STRING,
        allowNull: false
    },

    done:{
        type: DataTypes.BOOLEAN,
        defaultValue: false

    },

    createdbyUid:{
        type:  DataTypes.UUID,
        allowNull: false
    },

    assignedtoUid:{
        type: DataTypes.UUID,
        allowNull: false
    }

}, {sequelize, modelName: 'task'})

module.exports = Task;
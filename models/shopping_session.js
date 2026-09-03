'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ShoppingSession extends Model {
    static associate(models) {
      // 一筆交易屬於某個使用者
      models.ShoppingSession.belongsTo(models.User, { foreignKey: 'user_id', as: 'user' })
    }
  }
  ShoppingSession.init({
    user_id: DataTypes.INTEGER,
    total: DataTypes.DECIMAL
  }, {
    sequelize,
    modelName: 'ShoppingSession',
    tableName: 'shopping_sessions'
  });
  return ShoppingSession;
};
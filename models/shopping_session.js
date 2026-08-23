'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ShoppingSession extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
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
    tableName: 'shopping_session'
  });
  return ShoppingSession;
};
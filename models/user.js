'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // 一位使用者有多個地址
      models.User.hasMany(models.Addresses, { foreignKey: 'user_id', as: 'addresses' });
      // 一位使用者有多筆訂單
      models.User.hasMany(models.OrderDetails, { foreignKey: 'user_id', as: 'orders' });
      // 一位使用者有單筆消費紀錄
      models.User.hasOne(models.ShoppingSession, { foreignKey: 'user_id', as: 'shoppingSession' });
    }
  }
  User.init({
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    password: DataTypes.STRING,
    phone: DataTypes.STRING,
    role: DataTypes.ENUM('user', 'admin')
  }, {
    sequelize,
    modelName: 'User',
    tableName: 'users'
  });
  return User;
};
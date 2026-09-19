'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Addresses extends Model {
    static associate(models) {
      // 一個地址屬於一個使用者
      models.Addresses.belongsTo(models.User, { foreignKey: 'user_id', as: 'user' });
    }
  }
  Addresses.init({
    userId: DataTypes.INTEGER,
    recipientName: DataTypes.STRING,
    phone: DataTypes.STRING,
    zipcode: DataTypes.STRING,
    address: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Addresses',
    tableName: 'addresses'
  });
  return Addresses;
};
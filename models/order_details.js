'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class OrderDetails extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // 一筆訂單屬於某個使用者
      models.OrderDetails.belongsTo(models.User, { foreignKey: 'user_id', as: 'user' });
      // 一筆訂單有多個商品項目
      models.OrderDetails.hasMany(models.OrderItems, { foreignKey: 'order_id', as: 'items' });
      // 一筆訂單有一筆付款紀錄
      models.OrderDetails.hasOne(models.Payments, { foreignKey: 'order_id', as: 'payment' });
    }
  }
  OrderDetails.init({
    user_id: DataTypes.INTEGER,
    total: DataTypes.DECIMAL,
    address_id: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'OrderDetails',
    tableName:'order_details'
  });
  return OrderDetails;
};
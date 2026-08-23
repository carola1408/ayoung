'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Payments extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // 一筆付款紀錄屬於一筆訂單
      models.Payments.belongsTo(models.OrderDetails, { foreignKey: 'order_id', as: 'order' });
    }
  }
  Payments.init({
    order_id: DataTypes.INTEGER,
    method: DataTypes.STRING,
    status: DataTypes.STRING,
    amount: DataTypes.DECIMAL,
    transaction_id: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Payments',
    tableName: 'payments'
  });
  return Payments;
};
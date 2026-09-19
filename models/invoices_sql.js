'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class InvoicesSQL extends Model {
    static associate(models) {
      // 一張發票屬於某個使用者
      InvoicesSQL.belongsTo(models.User, {
        foreignKey: 'user_id', as: 'user'
      });
      // 一張發票有一筆訂單
      InvoicesSQL.hasOne(models.OrderDetails, { foreignKey: 'order_id', as: 'items' })
    }
  }
  InvoicesSQL.init({
    invoice_number: DataTypes.STRING,
    company_name: DataTypes.STRING,
    order_id: DataTypes.INTEGER,
    user_id: DataTypes.INTEGER,
    issue_date: DataTypes.DATE,
    random_code: DataTypes.STRING,
    amount: DataTypes.DECIMAL(10, 2),
    status: DataTypes.ENUM('issued', 'cancelled', 'refunded')
  }, {
    sequelize,
    modelName: 'InvoicesSQL',
    tableName: 'invoices_sql',
    timestamps: true
  });
  return InvoicesSQL;
};
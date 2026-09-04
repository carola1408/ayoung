'use strict';

/** @type {import('sequelize-cli').Migration} */
// 載入 mongoose
const mongoose = require('mongoose');
// 引入 Mongoose 的 Product model
const Product = require('../models/product');
// 加入這段 code, 僅在非正式環境時, 使用 dotenv
if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}
module.exports = {
  async up(queryInterface, Sequelize) {
    // 設定連線到 mongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      maxPoolSize: 10,
      minPoolSize: 2
    })
    // 查出 order_details 表裡的所有 id
    const orderDetails = await queryInterface.sequelize.query('SELECT id FROM order_details');
    // 查詢結果
    const orderList = orderDetails[0];
    // 從 MongoDB 撈出所有商品
    const products = await Product.find();
    if (!products.length)
      throw new Error('MongoDB 沒有商品');
    // 建立 order_items，每筆訂單對應一個商品
    const orderItems = orderList.map((order, index) => ({
      order_id: order.id,
      product_id: products[index % products.length]._id.toString(),
      quantity: Math.floor(Math.random() * 5) + 1,
      createdAt: new Date(),
      updatedAt: new Date()
    }));
    await queryInterface.bulkInsert('order_items', orderItems, {});
    // 關閉連線
    await mongoose.disconnect();
  },

  async down(queryInterface, Sequelize) {
    // 查出所有 order_details id
    const orderDetails = await queryInterface.sequelize.query('SELECT id FROM order_details;');
    const orderIds = orderDetails[0].map(order => order.id);
    await queryInterface.bulkDelete('order_items', { order_id: orderIds }, {});
  }
};

'use strict';

/** @type {import('sequelize-cli').Migration} */
// 可用的付款方式
const paymentOptions = {
  COD: 'Cash on Delivery',
  STORE_PICKUP: 'Convenience Store Pickup Payment',
  CREDIT_CARD: 'Credit Card'
};
// 可用的付款狀態
const paymentStatus = ['pending', 'paid', 'failed'];
function randomChoice(options) {
  return options[Math.floor(Math.random() * options.length)];
}

module.exports = {
  async up(queryInterface, Sequelize) {
    // 查出所有 order_details id
    const orderDetails = await queryInterface.sequelize.query('SELECT id FROM order_details;');
    const orderList = orderDetails[0];
    // 建立 payments，每筆訂單一筆付款紀錄
    const payments = orderList.map(order => ({
      order_id: order.id,
      method: randomChoice(Object.values(paymentOptions)),
      status: randomChoice(paymentStatus),
      amount: Math.floor(Math.random() * 5000) + 100,
      transaction_id: null,
      createdAt: new Date(),
      updatedAt: new Date()
    }));
    await queryInterface.bulkInsert('payments', payments, {});
  },

  async down(queryInterface, Sequelize) {
    // 查出所有 order_details id
    const orderDetails = await queryInterface.sequelize.query('SELECT id FROM order_details;');
    const orderIds = orderDetails[0].map(order => order.id);
    await queryInterface.bulkDelete('payments', { order_id: orderIds }, {});
  }
};

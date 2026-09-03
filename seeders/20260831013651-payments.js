'use strict';

/** @type {import('sequelize-cli').Migration} */
const SEED_PAYMENT = {
  order_id: 2,
  method: 'credit-card',
  status: 'paid',
  amount: 2000
};
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Payments', [{
      order_id: SEED_PAYMENT.order_id,
      method: SEED_PAYMENT.method,
      status: SEED_PAYMENT.status,
      amount: SEED_PAYMENT.amount,
      transaction_id: null,
      createdAt: new Date(),
      updatedAt: new Date()
    }], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Payments', {
      order_id: SEED_PAYMENT.order_id
    }, {});
  }
};

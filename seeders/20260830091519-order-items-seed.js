'use strict';

/** @type {import('sequelize-cli').Migration} */

const SEED_ORDER_ITEM = {
  order_id: 1,
  product_id: '6a8fa28307b7bc3ac0e58dad',
  quantity: 200
}
module.exports = {

  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('order_items', [{
      order_id: SEED_ORDER_ITEM.order_id,
      product_id: SEED_ORDER_ITEM.product_id,
      quantity: SEED_ORDER_ITEM.quantity,
      createdAt: new Date(),
      updatedAt: new Date()
    }], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('order_items', { order_id: SEED_ORDER_ITEM.order_id }, {});
  }
};

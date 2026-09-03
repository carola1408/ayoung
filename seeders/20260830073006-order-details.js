'use strict';

const { Query } = require('mongoose');

/** @type {import('sequelize-cli').Migration} */
const SEED_USER = {
  user_id: 1,
  total: 2000
}
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('order_details', [{
      user_id: SEED_USER.user_id,
      total: SEED_USER.total,
      createdAt: new Date(),
      updatedAt: new Date()
    }], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('order_details', { user_id: SEED_USER.user_id }, {});
  }
};

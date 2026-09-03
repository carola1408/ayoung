'use strict';

/** @type {import('sequelize-cli').Migration} */
const SEED_SHOPPING_SESSION = {
  user_id: 1,
  total: 10
};
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Shopping_sessions', [{
      user_id: SEED_SHOPPING_SESSION.user_id,
      total: SEED_SHOPPING_SESSION.total,
      createdAt: new Date(),
      updatedAt: new Date()
    }], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Shopping_sessions', {
      user_id: SEED_SHOPPING_SESSION.user_id
    }, {});
  }
};

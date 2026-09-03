'use strict';

/** @type {import('sequelize-cli').Migration} */
const SEED_USER = {
  user_id: 1,
  recipientName: 'lingorm',
  phone: '0988051127',
  zipcode: '700',
  address: '台南市中西區成功路100號'
}
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('addresses', [{
      user_id: SEED_USER.user_id,
      recipientName: SEED_USER.recipientName,
      phone: SEED_USER.phone,
      zipcode: SEED_USER.zipcode,
      address: SEED_USER.address,
      createdAt: new Date(),
      updatedAt: new Date()
    }], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('addresses', { user_id: SEED_USER.user_id }, {});
  }
};

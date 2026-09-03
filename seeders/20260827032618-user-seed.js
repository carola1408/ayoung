'use strict';
// bcryptjs
const bcrypt = require('bcryptjs');
/** @type {import('sequelize-cli').Migration} */
const SEED_USER = {
  name: 'lingorm',
  email: 'lingorm@test.com',
  password: '1127',
  phone: '0988051127',
  role: 'user'
}
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('users', [{
      name: SEED_USER.name,
      email: SEED_USER.email,
      password: bcrypt.hashSync(SEED_USER.password, bcrypt.genSaltSync(10)),
      phone: SEED_USER.phone,
      role: SEED_USER.role,
      createdAt: new Date(),
      updatedAt: new Date()
    }], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('users', { email: SEED_USER.email }, {})
  }
};

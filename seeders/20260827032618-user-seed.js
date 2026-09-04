'use strict';
// bcryptjs
const bcrypt = require('bcryptjs');
/** @type {import('sequelize-cli').Migration} */
const SEED_USERS = [{
  name: 'Lingorm',
  email: 'lingorm@test.com',
  password: '1127',
  phone: '0988051127',
  role: 'user'
},
{
  name: 'LoLo',
  email: 'lolo@test.com',
  password: '0915',
  phone: '0988091127',
  role: 'admin'

}
]
module.exports = {
  async up(queryInterface, Sequelize) {
    const usersWithHash = SEED_USERS.map(user => ({
      ...user,
      password: bcrypt.hashSync(user.password, bcrypt.genSaltSync(10)),
      createdAt: new Date(),
      updatedAt: new Date()
    }));
    await queryInterface.bulkInsert('users', usersWithHash, {});

  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('users', { email: SEED_USERS.map(user => user.email) }, {});
  }
};

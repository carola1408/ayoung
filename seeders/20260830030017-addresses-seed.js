'use strict';

/** @type {import('sequelize-cli').Migration} */

module.exports = {
  async up(queryInterface, Sequelize) {
    // 先查出 users 表裡的所有 id和 name
    const users = await queryInterface.sequelize.query('SELECT id, name FROM users;');
    // 抓查詢結果陣列
    const userList = users[0];
    const addresses = userList.map(user => {
      let addressData = {};
      if (user.name === 'Lingorm') {
        addressData = {
          recipientName: 'Lingorm',
          phone: '0988051127',
          zipcode: '700',
          address: '台南市中西區成功路100號'
        };
      } else if (user.name === 'LoLo') {
        addressData = {
          recipientName: 'LoLo',
          phone: '0988091127',
          zipcode: '700',
          address: '台南市中西區府前路一段100號'
        };
      }
      return {
        user_id: user.id,
        ...addressData,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    })
    await queryInterface.bulkInsert('addresses', addresses, {});
  },

  async down(queryInterface, Sequelize) {
    // 查出所有使用者 id
    const users = await queryInterface.sequelize.query('SELECT id FROM users;');
    const userIds = users[0].map(user => user.id);
    await queryInterface.bulkDelete('addresses', { user_id: userIds }, {});
  }
};

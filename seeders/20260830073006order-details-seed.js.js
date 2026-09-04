'use strict';

/** @type {import('sequelize-cli').Migration} */

module.exports = {
  async up(queryInterface, Sequelize) {
    // 查出 users 表裡的所有 id
    const users = await queryInterface.sequelize.query('SELECT id FROM users;');
    // 查詢結果陣列
    const userList = users[0];
    // 定義隨機金額函式
    function randomTotal(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    // 為每個使用者建立一筆訂單
    const orders = userList.map(user => ({
      user_id: user.id,
      total: randomTotal(50, 10000),
      createdAt: new Date(),
      updatedAt: new Date()
    }));
    await queryInterface.bulkInsert('order_details', orders, {});
  },

  async down(queryInterface, Sequelize) {
    // 查出所有使用者 id
    const users = await queryInterface.sequelize.query('SELECT id FROM users;');
    const userIds = users[0].map(user => user.id)
    await queryInterface.bulkDelete('order_details', { user_id: userIds }, {});
  }
};

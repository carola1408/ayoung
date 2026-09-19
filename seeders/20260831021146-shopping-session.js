'use strict';
const { Op } = require('sequelize');
// 產生一個 隨機金額
function randomTotal(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
// 產生一個 隨機數量
function randomCount(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
/** @type {import('sequelize-cli').Migration} */

module.exports = {
  async up(queryInterface, Sequelize) {
    // 查出 users 表裡的所有 id
    const users = await queryInterface.sequelize.query('SELECT id FROM users');
    // 查詢結果陣列
    const userList = users[0];
    let sessions = [];
    // 每個使用者隨機生成 1～3 筆 session
    userList.forEach(user => {
      const count = randomCount(1, 3);
      for (let i = 0; i < count; i++) {
        sessions.push({
          user_id: user.id,
          total: randomTotal(100, 5000),
          createdAt: new Date(),
          updatedAt: new Date()
        })
      }
    })
    await queryInterface.bulkInsert('shopping_sessions', sessions, {});
  },

  async down(queryInterface, Sequelize) {
    // 查出 users 表裡的所有 id
    const users = await queryInterface.sequelize.query('SELECT id FROM users');
    const userIds = users[0].map(user => user.id)
    await queryInterface.bulkDelete('shopping_sessions', {
      user_id: { [Op.in]: userIds }
    }, {});
  }
};

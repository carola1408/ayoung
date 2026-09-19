'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const transaction = await queryInterface.sequelize.transaction();
    try {
      // 查出 users 表裡的所有 id
      const users = await queryInterface.sequelize.query('SELECT id FROM users', { transaction });
      // 查詢結果陣列
      const userList = users[0];
      // 查出 order details 表裡的所有 id
      const orderDetails = await queryInterface.sequelize.query('SELECT id FROM order_details', { transaction });
      // 查詢結果陣列
      const orderList = orderDetails[0];
      // 建立發票資料（假設一個 user 對應一個 order）
      const invoices = userList.map((user, index) => ({
        invoice_number: `INV-${Date.now()}-${index}`,
        company_name: '阿勇股份有限公司',
        order_id: orderList[index] ? orderList[index].id : orderList[0].id,
        user_id: user.id,
        issue_date: new Date(),
        random_code: Math.floor(1000 + Math.random() * 9000).toString(),
        amount: 2887,
        status: 'issued',
        createdAt: new Date(),
        updatedAt: new Date()

      }));
      await queryInterface.bulkInsert('invoices_sql', invoices, { transaction });
      // 所有操作成功 → 提交
      await transaction.commit();
    } catch (err) {
      // 有錯誤 → 回滾
      await transaction.rollback();
      throw err;
    }
  },



  async down(queryInterface, Sequelize) {
    const transaction = await queryInterface.sequelize.transaction();

    // 刪除所有 invoices_sql 的資料
    try {
      await queryInterface.bulkDelete('invoices_sql', null, { transaction });
      await transaction.commit();
    } catch (err) {
      await transaction.rollback();
      throw err;
    }
  }
};

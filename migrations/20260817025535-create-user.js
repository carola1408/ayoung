'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('users', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull: false // 必填
      },
      email: {
        type: Sequelize.STRING(255),
        allowNull: false, // 必填
        unique: true      // email 建議加唯一性
      },
      password: {
        type: Sequelize.STRING(255),
        allowNull: false // 必填
      },
      phone: {
        type: Sequelize.STRING(30),
        allowNull: false, // 必填
        unique: true      // 建議加唯一性
      },
      role: {
        type: Sequelize.ENUM('user', 'admin'),
        defaultValue: 'user' // 預設角色
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('users');
  }
};
'use strict';

const bcrypt = require("bcrypt");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const password_hash = await bcrypt.hash("admin123", 10);

    // prevent duplicate admin
    const existing = await queryInterface.rawSelect(
      'users',
      {
        where: {
          email: 'admin@mail.com',
        },
      },
      ['id']
    );

    if (existing) return;

    await queryInterface.bulkInsert('users', [
      {
        role: 'admin',
        user_name: 'Admin',
        email: 'admin@mail.com',
        password_hash,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('users', {
      email: 'admin@example.com',
    });
  },
};

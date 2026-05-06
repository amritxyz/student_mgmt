/**
 * sudents.model.js
 *
 * This file contains PostgreSQL schema and queries for the students table.
 * And handle database operations related to student profiles only.
 *
 * This table stores student related data. Common user data like name, email
 * and role are stored in the users table.
 *
 * Relations:
 * users.id -> students.user_id
 *
 * SEE ALSO: users.model.js & teachers.model.js
 */
const pool = require("../config/db.config.js");

const TABLE = "students"
const TABLE_USERS = "users"

/**
 * Creates students table.
 *
 * Each students table is linked to exactly one user account using user_id.
 */
async function create_students_profile() {
  const query = `
    CREATE TABLE IF NOT EXISTS ${TABLE} (
      id          SERIAL PRIMARY KEY,
      user_id     INT NOT NULL UNIQUE
                  REFERENCES ${TABLE_USERS}(id) ON DELETE CASCADE,
      gpa         DECIMAL(3, 2),
      major       TEXT,
      created_at  TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
    )
  `;

  try {
    await pool.query(query);
    console.log(`[INFO] table ${TABLE} created successfully`)
  }
  catch (err) {
    console.error(`[ERROR] create_${TABLE}_profile`, err.message);
  }
}

async function insert_student(client, user_id) {
  const { rows } = await client.query(`
      INSERT INTO ${TABLE} (user_id)
      VALUES ($1)
      RETURNING id
    `, [user_id]);

  return rows[0];
}

module.exports = {
  create_students_profile,
  insert_student
};

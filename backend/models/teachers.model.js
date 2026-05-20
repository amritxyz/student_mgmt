/**
 * teachers.model.js
 *
 * This file contains PostgreSQL schema and queries for the teachers table.
 * And handle database operations related to teachers profiles only.
 *
 * This table stores teacher related data. Common user data like name, email
 * and role are stored in the users table.
 *
 * Relations:
 * users.id -> teachers.user_id
 *
 * SEE ALSO: users.model.js & students.model.js
 */
const pool = require("../config/db.config.js");

const TABLE = "teachers"
const TABLE_USERS = "users"

/**
 * Creates teachers table.
 *
 * Each teachers table is linked to exactly one user account using user_id.
 */
async function create_teachers_profile() {
  const query = `
    CREATE TABLE IF NOT EXISTS ${TABLE} (
      id              SERIAL PRIMARY KEY,
      user_id         INT NOT NULL UNIQUE
                      REFERENCES ${TABLE_USERS}(id) ON DELETE CASCADE,
      department      TEXT,
      hire_date       DATE,
      specialization  TEXT,
      created_at      TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
    )
  `;


  await pool.query(query);
  console.log(`[INFO] table ${TABLE} created successfully`)
}

async function insert_teacher(client, user_id, department, hire_date, specialization) {
  const { rows } = await client.query(`
    INSERT INTO ${TABLE} (user_id, department, hire_date, specialization)
    VALUES ($1, $2, $3, $4)
    `, [user_id, department, hire_date, specialization]);
  return rows[0];
}

async function get_all_teachers() {
  const { rows } = await pool.query(`
    SELECT
      t.id AS teacher_id,
      t.user_id,
      t.department,
      t.hire_date,
      t.specialization,
      t.created_at,
      u.user_name,
      u.email,
      u.role
    FROM teachers t
    JOIN users u ON u.id = t.user_id
    WHERE u.role = 'teacher'
  `);

  return rows;
}

module.exports = {
  create_teachers_profile,
  insert_teacher,
  get_all_teachers
};

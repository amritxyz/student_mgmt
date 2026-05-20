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

async function get_teachers(sort, order, search, limit, offset) {
  const { rows } = await pool.query(
    `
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
    JOIN users u ON u.id = t.user_id AND u.role = 'teacher'
    WHERE u.user_name ILIKE $1
    ORDER BY ${sort} ${order}
    LIMIT $2 OFFSET $3
    `,
    [`%${search}%`, Number(limit), Number(offset)]
  );

  return rows;
}

async function delete_teachers_by_id(id) {
  const { rows } = await pool.query(`
    SELECT user_id FROM ${TABLE} WHERE id = $1
  `, [id]);

  if (!rows.length) {
    return;
  }
  const user_id = rows[0].user_id;

  await pool.query(`
      DELETE FROM ${TABLE}
      WHERE id = $1
    `, [id]);

  await pool.query(`
    DELETE FROM ${TABLE_USERS}
    WHERE id = $1
  `, [user_id]);

  return rows;
}

module.exports = {
  create_teachers_profile,
  insert_teacher,
  get_all_teachers,
  get_teachers,
  delete_teachers_by_id
};

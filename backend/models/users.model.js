/**
 * users.model.js
 *
 * This file contains PostgreSQL schema and queries for the users table, And
 * handle database operations related to login / registrations details only.
 *
 * This table stores only common account data shared by all user roles.
 *
 * Role specific data is stored in separate tables because students and
 * teachers has completely different attributes and requirements.
 *
 * SEE ALSO: students.model.js & teachers.model.js
 */

const pool = require("../config/db.config.js");

const TABLE = "users"

/**
 * Creates users table.
 */
async function create_users_profile() {
  const query = `
    CREATE TABLE IF NOT EXISTS ${TABLE} (
      id              SERIAL PRIMARY KEY,
      role            TEXT NOT NULL CHECK (role IN ('teacher', 'student', 'admin')),
      user_name       TEXT NOT NULL,
      email           TEXT NOT NULL UNIQUE,
      password_hash   TEXT NOT NULL,
      created_at      TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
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

async function insert_user(client, role, user_name, email, password_hash) {
  const { rows } = await client.query(`
      INSERT INTO ${TABLE} (role, user_name, email, password_hash)
      VALUES ($1, $2, $3, $4)
      RETURNING id, role
    `, [role, user_name, email, password_hash]);

  return rows[0];
}

async function get_all_users() {
  const { rows } = await pool.query(`
    SELECT id, email, role, user_name
    FROM ${TABLE}
  `);
  return rows;
}

async function get_user_by_email(email) {
  const { rows } = await pool.query(`
    SELECT id, role, user_name, email, password_hash
    FROM ${TABLE}
    WHERE email = $1
  `, [email]);

  return rows[0] || null;
}

module.exports = {
  create_users_profile,
  insert_user,
  get_all_users,
  get_user_by_email
};

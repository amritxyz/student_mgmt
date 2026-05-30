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
const app_error = require("../utils/error.util.js");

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

async function get_users(role, is_approved, search, limit, offset) {
  const table =
    role === "student"
      ? "students"
      : role === "teacher"
        ? "teachers"
        : null;

  if (!table) {
    throw new app_error("Invalid role", 401);
  }

  const { rows } = await pool.query(`
    SELECT
      u.id,
      u.user_name,
      u.email,
      u.is_approved,
      r.created_at,
      r.user_id
    FROM ${table} r
    JOIN users u
    ON u.id = r.user_id
    WHERE u.is_approved = $1
    AND u.user_name ILIKE $2
    ORDER BY r.created_at DESC
    LIMIT $3 OFFSET $4
  `, [is_approved, `%${search}%`, Number(limit), offset]);

  return rows;
}

async function get_unapproved_users(role) {
  const rows = await pool.query(`
    SELECT
      u.id,
      u.user_name,
      u.email,
      r.created_at,
      r.user_id
    FROM ${role}s r
    JOIN users u
    ON u.id = r.user_id
    WHERE u.is_approved = false
  `);

  return rows;
}

async function handle_approve(id, role, is_approved) {
  const { rows } = await pool.query(`
    UPDATE ${TABLE}
    SET is_approved = $1
    WHERE id = $2 AND role = $3
    RETURNING *
  `, [is_approved, id, role]);

  return rows;
}

module.exports = {
  create_users_profile,
  insert_user,
  get_all_users,
  get_user_by_email,
  get_users,
  get_unapproved_users,
  handle_approve
};

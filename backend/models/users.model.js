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
      id         SERIAL PRIMARY KEY,
      role       TEXT NOT NULL CHECK (role IN ('teacher', 'student')),
      user_name  TEXT NOT NULL,
      email      TEXT NOT NULL UNIQUE,
      password   TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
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

async function create_new_user(role, user_name, email, password) {
  const query = `
    INSERT INTO ${TABLE} (role, user_name, email, password)
    VALUE ($1, $2, $3, $4)
    RETURNING role, user_name, email, password
  `;
  const values = [role, user_name, email, password];

  if (role === "student") {
    // TODO create inside students table
  } else {
    // TODO create inside teachers table also
  }

  const result = await pool.query(query, values);
  return result.rows[0];
}

module.exports = {
  create_users_profile,
};

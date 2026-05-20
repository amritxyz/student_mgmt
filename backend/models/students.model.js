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

  await pool.query(query);
  console.log(`[INFO] table ${TABLE} created successfully`)
}

async function insert_student(client, user_id) {
  const { rows } = await client.query(`
    INSERT INTO ${TABLE} (user_id)
    VALUES ($1)
    RETURNING id
  `, [user_id]);

  return rows[0];
}

async function get_students(search, offset, limit, sort, order) {
  const sort_map = {
    created_at: "s.created_at",
    user_name: "u.user_name",
    email: "u.email",
    gpa: "s.gpa",
    major: "s.major"
  };

  const sort_column = sort_map[sort] || "s.created_at";

  const { rows } = await pool.query(`
    SELECT
      s.id,
      s.user_id,
      u.user_name,
      u.email,
      s.gpa,
      s.major
    FROM ${TABLE} s
    LEFT JOIN ${TABLE_USERS} u
    ON s.user_id = u.id
    WHERE u.user_name ILIKE $1
    ORDER BY ${sort_column} ${order}
    LIMIT $2
    OFFSET $3

  `, [`%${search}%`, limit, offset]
  );

  return rows;
}

async function get_all_students() {
  const { rows } = await pool.query(`
    SELECT s.id, s.user_id, u.user_name, u.email, s.gpa, s.major
    FROM ${TABLE} s
    LEFT JOIN users u ON s.user_id = u.id
  `);

  return rows;
}

async function delete_student_with_id(id) {
  const { rows } = await pool.query(`
    SELECT user_id FROM ${TABLE} WHERE id = $1
  `, [id]);
  console.log(rows.user_id);

  if (!rows.length) {
    return null;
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
  create_students_profile,
  insert_student,
  get_students,
  get_all_students,
  delete_student_with_id
};

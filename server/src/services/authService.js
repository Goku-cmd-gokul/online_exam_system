const { pool } = require("../config/database");
const { hashPassword, comparePassword } = require("../utils/password");
const { generateToken } = require("../utils/jwt");

async function registerUser({ name, email, password, role = "STUDENT" }) {
  const normalizedEmail = email.trim().toLowerCase();

  if (!["ADMIN", "STUDENT"].includes(role)) {
    throw new Error("Invalid role");
  }

  const existingUser = await pool.query(
    "SELECT id FROM users WHERE email = $1",
    [normalizedEmail]
  );

  if (existingUser.rows.length > 0) {
    throw new Error("Email already registered");
  }

  const passwordHash = await hashPassword(password);

  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, role, created_at`,
    [name.trim(), normalizedEmail, passwordHash, role]
  );

  const user = result.rows[0];

  return {
    user,
    token: generateToken(user),
  };
}

async function loginUser({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase();

  const result = await pool.query(
    `SELECT id, name, email, password_hash, role
     FROM users
     WHERE email = $1`,
    [normalizedEmail]
  );

  if (result.rows.length === 0) {
    throw new Error("Invalid email or password");
  }

  const user = result.rows[0];

  const validPassword = await comparePassword(
    password,
    user.password_hash
  );

  if (!validPassword) {
    throw new Error("Invalid email or password");
  }

  delete user.password_hash;

  return {
    user,
    token: generateToken(user),
  };
}

async function getUserById(userId) {
  const result = await pool.query(
    `SELECT id, name, email, role, created_at
     FROM users
     WHERE id = $1`,
    [userId]
  );

  if (result.rows.length === 0) {
    throw new Error("User not found");
  }

  return result.rows[0];
}

module.exports = {
  registerUser,
  loginUser,
  getUserById,
};
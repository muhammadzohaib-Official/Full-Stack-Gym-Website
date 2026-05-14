const { pool } = require('../config/db');
const bcrypt = require('bcryptjs');

class UserModel {
  // Create new user with encrypted password
  static async create({ name, email, password, phone, membership_type = 'basic' }) {
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const [result] = await pool.query(
      `INSERT INTO users (name, email, password, phone, membership_type) 
       VALUES (?, ?, ?, ?, ?)`,
      [name, email, hashedPassword, phone || null, membership_type]
    );
    return result.insertId;
  }

  // Find user by email
  static async findByEmail(email) {
    const [rows] = await pool.query(
      'SELECT * FROM users WHERE email = ? AND is_active = TRUE',
      [email]
    );
    return rows[0] || null;
  }

  // Find user by ID
  static async findById(id) {
    const [rows] = await pool.query(
      'SELECT id, name, email, phone, membership_type, created_at FROM users WHERE id = ? AND is_active = TRUE',
      [id]
    );
    return rows[0] || null;
  }

  // Compare password
  static async comparePassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  // Update user profile
  static async update(id, { name, phone }) {
    const [result] = await pool.query(
      'UPDATE users SET name = ?, phone = ? WHERE id = ?',
      [name, phone, id]
    );
    return result.affectedRows > 0;
  }

  // Check email exists
  static async emailExists(email) {
    const [rows] = await pool.query(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );
    return rows.length > 0;
  }
}

module.exports = UserModel;

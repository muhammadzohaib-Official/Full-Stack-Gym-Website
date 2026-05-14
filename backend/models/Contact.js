const { pool } = require('../config/db');

class ContactModel {
  static async create({ name, email, phone, subject, message }) {
    const [result] = await pool.query(
      `INSERT INTO contact_messages (name, email, phone, subject, message) 
       VALUES (?, ?, ?, ?, ?)`,
      [name, email, phone || null, subject || null, message]
    );
    return result.insertId;
  }

  static async getAll() {
    const [rows] = await pool.query(
      'SELECT * FROM contact_messages ORDER BY created_at DESC'
    );
    return rows;
  }
}

module.exports = ContactModel;

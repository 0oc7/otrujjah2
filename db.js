const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const config = require('./config/env');

// Create connection to MySQL database
const connection = mysql.createConnection({
  host: config.db.host,
  user: config.db.user,
  password: config.db.password,
  database: config.db.database,
  charset: 'utf8mb4',
  connectTimeout: 30000,
  acquireTimeout: 30000,
  timeout: 30000
});

// Connect to database
connection.connect((err) => {
  if (err) {
    console.error('Error connecting to database:', err);
    return;
  }
  console.log('Successfully connected to the database.');
});

module.exports = connection;
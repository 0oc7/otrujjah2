const db = require('./db');

// Query to check admin user
const sql = 'SELECT * FROM users WHERE email = ?';
const email = 'ad9002500@gmail.com';

db.query(sql, [email], (err, results) => {
  if (err) {
    console.error('Database error:', err);
    return;
  }

  if (results.length === 0) {
    console.log('Admin user not found');
    return;
  }

  const user = results[0];
  console.log('Admin user found:', user);
  console.log('User role:', user.role);
  
  db.end();
});
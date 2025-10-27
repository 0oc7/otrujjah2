const db = require('./db');
const bcrypt = require('bcryptjs');

console.log('Creating test user...\n');

const username = 'Test User';
const email = 'test@example.com';
const password = bcrypt.hashSync('password123', 10);
const role = 'client';

const sql = 'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)';

db.query(sql, [username, email, password, role], (err, result) => {
    if (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            console.log('⚠️ User already exists. Fetching user info...');
            db.query('SELECT id, username, email, role FROM users WHERE email = ?', [email], (err2, results) => {
                if (err2) {
                    console.error('❌ Error:', err2);
                    process.exit(1);
                }
                console.log('\n✅ Existing user:');
                console.log(JSON.stringify(results[0], null, 2));
                console.log('\n📧 Email: test@example.com');
                console.log('🔑 Password: password123');
                process.exit(0);
            });
        } else {
            console.error('❌ Error creating user:', err);
            process.exit(1);
        }
    } else {
        console.log('✅ Test user created successfully!');
        console.log('🆔 User ID:', result.insertId);
        console.log('👤 Username:', username);
        console.log('📧 Email:', email);
        console.log('🔑 Password: password123');
        console.log('\n💡 You can now login with these credentials');
        process.exit(0);
    }
});

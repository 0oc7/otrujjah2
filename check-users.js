const db = require('./db');

console.log('Checking users in database...\n');

db.query('SELECT id, username, email, role FROM users', (err, results) => {
    if (err) {
        console.error('❌ Error:', err);
        process.exit(1);
    }
    
    console.log('✅ Users found:', results.length);
    console.log('\nUser List:');
    console.log(JSON.stringify(results, null, 2));
    
    if (results.length === 0) {
        console.log('\n⚠️ No users found! Creating test user...\n');
        
        const bcrypt = require('bcryptjs');
        const password = bcrypt.hashSync('password123', 10);
        
        const insertSql = 'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)';
        db.query(insertSql, ['Test User', 'test@example.com', password, 'user'], (err, result) => {
            if (err) {
                console.error('❌ Error creating user:', err);
                process.exit(1);
            }
            console.log('✅ Test user created with ID:', result.insertId);
            console.log('📧 Email: test@example.com');
            console.log('🔑 Password: password123');
            process.exit(0);
        });
    } else {
        process.exit(0);
    }
});

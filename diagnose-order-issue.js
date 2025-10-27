const db = require('./db');

console.log('🔍 Diagnosing Order Creation Issue...\n');

// Step 1: Check all users
db.query('SELECT id, username, email, role FROM users ORDER BY id', (err, users) => {
    if (err) {
        console.error('❌ Error fetching users:', err);
        process.exit(1);
    }
    
    console.log('📋 EXISTING USERS IN DATABASE:');
    console.log('================================');
    if (users.length === 0) {
        console.log('⚠️  NO USERS FOUND! Database is empty.');
        console.log('\n💡 Solution: Create a user first');
        console.log('   Run: node create-test-user.js\n');
        process.exit(0);
    }
    
    users.forEach(user => {
        console.log(`✅ ID: ${user.id} | ${user.username} (${user.email}) - ${user.role}`);
    });
    
    const userIds = users.map(u => u.id);
    console.log('\n✅ Valid user IDs:', userIds.join(', '));
    
    // Step 2: Check existing orders
    db.query('SELECT id, user_id, status, created_at FROM orders ORDER BY created_at DESC LIMIT 5', (err2, orders) => {
        if (err2) {
            console.error('❌ Error fetching orders:', err2);
        } else {
            console.log('\n📦 RECENT ORDERS:');
            console.log('==================');
            if (orders.length === 0) {
                console.log('ℹ️  No orders yet');
            } else {
                orders.forEach(order => {
                    const userExists = userIds.includes(order.user_id);
                    const status = userExists ? '✅' : '❌';
                    console.log(`${status} Order #${order.id} | User ID: ${order.user_id} | ${order.status} | ${order.created_at}`);
                });
            }
        }
        
        // Step 3: Provide recommendations
        console.log('\n💡 RECOMMENDATIONS:');
        console.log('====================');
        console.log('1. To create an order, use one of these user IDs:', userIds.join(', '));
        console.log('2. Make sure you are logged in with a valid user');
        console.log('3. Check your localStorage user data matches existing user ID');
        console.log('\n📝 TO FIX:');
        console.log('----------');
        console.log('Option A: Login with existing user');
        users.forEach(user => {
            if (user.email === 'test@example.com') {
                console.log(`   - Test User: ${user.email} / password123 (ID: ${user.id})`);
            }
        });
        console.log('\nOption B: Create new test user');
        console.log('   Run: node create-test-user.js');
        console.log('\nOption C: Register new account');
        console.log('   Go to: http://localhost:3000/client/register.html\n');
        
        process.exit(0);
    });
});

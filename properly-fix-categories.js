const mysql = require('mysql2/promise');

async function properlyFixCategories() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'As120340560',
        database: 'perfume_store_db'
    });

    try {
        console.log('🔧 Properly fixing category JSON format...\n');
        
        // Update using JSON_ARRAY function
        await connection.execute(
            `UPDATE products SET categories = JSON_ARRAY('men','wedding','summer') WHERE id = 1`
        );
        console.log('✅ Updated product 1: men, wedding, summer');
        
        await connection.execute(
            `UPDATE products SET categories = JSON_ARRAY('women','occasions') WHERE id = 2`
        );
        console.log('✅ Updated product 2: women, occasions');
        
        await connection.execute(
            `UPDATE products SET categories = JSON_ARRAY('men','occasions') WHERE id = 3`
        );
        console.log('✅ Updated product 3: men, occasions');
        
        await connection.execute(
            `UPDATE products SET categories = JSON_ARRAY('men','wedding','summer') WHERE id = 4`
        );
        console.log('✅ Updated product 4: men, wedding, summer');
        
        // Verify
        const [products] = await connection.execute('SELECT id, name, categories FROM products');
        
        console.log('\n✅ Verification:');
        products.forEach(p => {
            console.log(`\n${p.id}: ${p.name}`);
            console.log(`   Raw: ${JSON.stringify(p.categories)}`);
            if (p.categories) {
                console.log(`   Parsed: ${p.categories.join(', ')}`);
            }
        });
        
        console.log('\n🎉 All categories properly set!');
        
    } catch (error) {
        console.error('Error:', error);
    } finally {
        await connection.end();
    }
}

properlyFixCategories();

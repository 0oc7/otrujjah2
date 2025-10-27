const mysql = require('mysql2');
const bcrypt = require('bcryptjs');

// Database connection configuration
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'As120340560',
  multipleStatements: true // Allow multiple statements
});

// Hash the admin password
const adminPassword = 'As120340560';
const hashedPassword = bcrypt.hashSync(adminPassword, 10);

// SQL statements to create database and tables
const createDatabaseSQL = `
  CREATE DATABASE IF NOT EXISTS perfume_store_db;
  USE perfume_store_db;

  CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('client', 'admin') DEFAULT 'client',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    image VARCHAR(255),
    top_notes TEXT,
    middle_notes TEXT,
    base_notes TEXT,
    type ENUM('رجالي', 'نسائي', 'محايد') DEFAULT 'محايد',
    categories JSON,
    rating DECIMAL(3, 2) DEFAULT 0.00,
    reviews INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    products JSON NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'confirmed', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
    shipping_address JSON NOT NULL,
    payment_method ENUM('cod', 'vodafone', 'instapay') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
  );
`;

// Insert admin user
const insertAdminSQL = `
  USE perfume_store_db;
  INSERT IGNORE INTO users (username, email, password, role) VALUES ('admin', 'ad9002500@gmail.com', '${hashedPassword}', 'admin');
`;

// Insert sample products
const insertSampleProductsSQL = `
  USE perfume_store_db;
  INSERT IGNORE INTO products (name, description, price, image, top_notes, middle_notes, base_notes, type, categories, rating, reviews) VALUES
  ('دولتشي آند غابانا الأزرق', 'عطر رجالي فاخر من دولتشي آند غابانا بتركيز إكسترا', 1200.00, 'assets/images/products/d&g_blue.jpg', 'حمضيات، ليمون، برتقال', 'الجذر، الفلفل، النعناع', 'عنبر، مسك، خشب الأبنوس', 'رجالي', '["men", "summer", "citrus"]', 4.8, 120),
  ('شانيل رقم 5', 'أيقونة العطور النسائية من شانيل', 2500.00, 'assets/images/products/chanel_no5.jpg', 'ألدهيد، ليمون، neroli', 'الورد، الياقوت، اليرسان', 'الفانيليا، المسك، العنبر', 'نسائي', '["women", "women-luxury", "occasions", "winter", "floral"]', 4.9, 350),
  ('ديور سوفاج', 'عطر رجالي حديث من ديور', 1800.00, 'assets/images/products/dior_sauvage.jpg', 'برغموت كالابريا، الفلفل', 'الأمبراكس، الجوجوبا', 'العنبر، المسك، الخشب', 'رجالي', '["men", "men-luxury", "occasions", "wedding"]', 4.7, 280);
`;

// Execute the SQL statements
connection.query(createDatabaseSQL, (err, results) => {
  if (err) {
    console.error('Error creating database and tables:', err);
    connection.end();
    return;
  }
  
  console.log('Database and tables created successfully!');
  
  // Insert admin user
  connection.query(insertAdminSQL, (err, results) => {
    if (err) {
      console.error('Error inserting admin user:', err);
    } else {
      console.log('Admin user inserted successfully!');
    }
    
    // Insert sample products
    connection.query(insertSampleProductsSQL, (err, results) => {
      if (err) {
        console.error('Error inserting sample products:', err);
      } else {
        console.log('Sample products inserted successfully!');
      }
      
      connection.end();
      console.log('Database setup completed!');
    });
  });
});
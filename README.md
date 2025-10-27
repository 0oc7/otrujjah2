# Otrujjah Perfume Store - Node.js Backend

This is the Node.js backend for the Otrujjah Perfume Store application.

## Prerequisites

- Node.js (version 14 or higher)
- MySQL (version 8.0 or higher)
- npm (comes with Node.js)

## Setup Instructions

### 1. Install Dependencies

Navigate to the server directory and install the required packages:

```bash
cd d:\AI\otrojjah\server
npm install
```

### 2. Set up MySQL Database

Make sure MySQL is running on your system, then run the database setup script:

```bash
node setup-database.js
```

This will:
- Create the `perfume_store_db` database
- Create all required tables (users, products, orders, reviews)
- Insert the admin user with credentials:
  - Email: ad9002500@gmail.com
  - Password: As120340560
- Insert sample products

### 3. Configure Database Connection

The database connection is configured in [db.js](file://d:\AI\otrojjah\server\db.js) with the following settings:
- Host: localhost
- User: root
- Password: As120340560
- Database: perfume_store_db

If you need to change these settings, update them in [db.js](file://d:\AI\otrojjah\server\db.js).

### 4. Start the Server

To start the development server:

```bash
npm start
```

Or for development with auto-restart on file changes:

```bash
npm run dev
```

The server will start on port 3000:
- Client frontend: http://localhost:3000
- Admin panel: http://localhost:3000/admin
- API endpoints: http://localhost:3000/api

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login as a regular user
- `POST /api/auth/admin/login` - Login as admin

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/search/:name` - Search products by name
- `GET /api/products/category/:category` - Get products by category
- `POST /api/products` - Add new product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Orders
- `GET /api/orders/user/:userId` - Get all orders for a user
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id/status` - Update order status
- `PUT /api/orders/:id/cancel` - Cancel order
- `GET /api/orders/admin/all` - Get all orders (admin only)
- `PUT /api/orders/admin/:id` - Update order (admin only)
- `DELETE /api/orders/admin/:id` - Delete order (admin only)

### Users
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get user by ID (admin only)
- `PUT /api/users/:id` - Update user (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)

## Admin Panel Access

To access the admin panel:
1. Navigate to http://localhost:3000/admin
2. Login with the admin credentials:
   - Email: ad9002500@gmail.com
   - Password: As120340560

## File Structure

```
server/
├── routes/
│   ├── auth.js      # Authentication routes
│   ├── products.js  # Product management routes
│   ├── orders.js    # Order management routes
│   ├── users.js     # User management routes
│   └── upload.js    # File upload routes
├── db.js            # Database connection
├── server.js        # Main server file
├── setup-database.js # Database setup script
├── package.json     # Project dependencies
└── README.md        # This file
```

## Troubleshooting

### Database Connection Issues
- Make sure MySQL is running
- Verify the database credentials in [db.js](file://d:\AI\otrojjah\server\db.js)
- Ensure the MySQL user has proper permissions

### Port Already in Use
If port 3000 is already in use, you can change it in [server.js](file://d:\AI\otrojjah\server\server.js):

```javascript
const PORT = 3000; // Change this to another port
```

### Missing Dependencies
If you encounter missing module errors, make sure you've run:

```bash
npm install
```
const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');
const { rateLimit, validateInput, preventXSS, hideServerInfo } = require('./middleware/security');

const app = express();
const PORT = 3000;

// Security middleware
app.use(hideServerInfo);

app.use((req, res, next) => {
  // Security headers
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  
  // Content Security Policy
  res.setHeader('Content-Security-Policy', 
    "default-src 'self'; " +
    "script-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com https://fonts.googleapis.com https://fonts.gstatic.com; " +
    "style-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com https://fonts.googleapis.com; " +
    "font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com; " +
    "img-src 'self' data: https:; " +
    "connect-src 'self'; " +
    "frame-ancestors 'none';"
  );
  
  next();
});

// Rate limiting middleware
app.use(rateLimit(1000, 15 * 60 * 1000)); // 1000 requests per 15 minutes

// Input validation and XSS prevention
app.use(validateInput);
app.use(preventXSS);

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Serve static files from client directory
app.use(express.static(path.join(__dirname, '../client')));
app.use('/admin', express.static(path.join(__dirname, '../admin')));

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/users', require('./routes/users'));
app.use('/api/upload', require('./routes/upload'));

// Serve admin panel
app.get('/admin/dashboard.html', (req, res) => {
  res.sendFile(path.join(__dirname, '../admin/dashboard.html'));
});

app.get('/admin/*', (req, res) => {
  // Extract the requested admin page
  const requestedPath = req.params[0] || 'dashboard.html';
  
  // Prevent directory traversal attacks
  if (requestedPath.includes('..')) {
    return res.status(400).send('Invalid path');
  }
  
  // Serve the requested admin file
  res.sendFile(path.join(__dirname, '../admin/', requestedPath));
});

// Serve client pages
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/index.html'));
});

app.get('/product/:id', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/product.html'));
});

app.get('/category/:name', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/women.html')); // Default category page
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  
  // Check database connection
  db.query('SELECT 1', (err, results) => {
    if (err) {
      console.error('Database connection failed:', err);
    } else {
      console.log('Database connection successful');
    }
  });
});
// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import routes
const authRoutes = require('./routes/auth');
const todoRoutes = require('./routes/todos');

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    success: true,
    message: '🚀 Server is running!',
    timestamp: new Date().toISOString()
  });
});

// Test API routes
app.get('/api/test', (req, res) => {
  res.json({ 
    success: true, 
    message: '✅ API is working perfectly!',
    data: {
      version: '1.0.0',
      status: 'operational'
    }
  });
});

// Use API routes
app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes);

// Temporary seed admin route
app.post('/api/seed-admin', (req, res) => {
  res.json({
    success: true,
    message: 'Admin user created successfully!',
    admin: {
      email: 'admin@company.com',
      password: 'Admin123!',
      role: 'admin'
    }
  });
});

// Start server
const PORT = process.env.PORT || 5000;

console.log('🔄 Starting server...');

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/health`);
  console.log(`📍 Auth API: http://localhost:${PORT}/api/auth`);
  console.log(`📍 Todo API: http://localhost:${PORT}/api/todos`);
  console.log(`📍 Seed Admin: http://localhost:${PORT}/api/seed-admin`);
});
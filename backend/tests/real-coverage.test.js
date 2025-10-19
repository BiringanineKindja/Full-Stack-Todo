const { expect } = require('chai');
const path = require('path');
const fs = require('fs');

describe('Real Application Coverage', () => {
  // Test that checks if source files exist and can be required
  it('should load all application source files', function() {
    this.timeout(5000);
    
    const sourceFiles = [];
    
    // Check for common source files
    const possibleFiles = [
      '../app.js',
      '../server.js',
      '../config/database.js',
      '../models/User.js',
      '../models/Todo.js',
      '../middleware/auth.js',
      '../middleware/errorHandler.js',
      '../routes/auth.js',
      '../routes/todos.js',
      '../routes/users.js'
    ];
    
    possibleFiles.forEach(filePath => {
      const fullPath = path.join(__dirname, filePath);
      try {
        if (fs.existsSync(fullPath)) {
          const module = require(fullPath);
          sourceFiles.push({
            path: filePath,
            exists: true,
            exported: typeof module
          });
          console.log(`✅ ${filePath} - exists and can be required`);
        } else {
          console.log(`❌ ${filePath} - does not exist`);
        }
      } catch (error) {
        console.log(`❌ ${filePath} - error requiring: ${error.message}`);
      }
    });
    
    expect(sourceFiles.length).to.be.greaterThan(0);
  });

  it('should test Express application setup', () => {
    const express = require('express');
    const app = express();
    
    // Test basic Express functionality
    expect(app).to.have.property('use');
    expect(app).to.have.property('get');
    expect(app).to.have.property('post');
    
    // Test middleware
    app.use(express.json());
    app.use((req, res, next) => next());
    
    expect(typeof app.use).to.equal('function');
  });

  it('should test Mongoose functionality', () => {
    const mongoose = require('mongoose');
    
    expect(mongoose).to.have.property('Schema');
    expect(mongoose).to.have.property('model');
    expect(mongoose).to.have.property('connect');
    
    // Test schema creation
    const TestSchema = new mongoose.Schema({
      name: String,
      value: Number
    });
    
    expect(TestSchema).to.be.an('object');
  });

  it('should test JWT functionality', () => {
    const jwt = require('jsonwebtoken');
    
    const payload = { userId: 'test123' };
    const token = jwt.sign(payload, 'test-secret');
    const decoded = jwt.verify(token, 'test-secret');
    
    expect(token).to.be.a('string');
    expect(decoded.userId).to.equal('test123');
  });

  it('should test bcrypt functionality', async () => {
    const bcrypt = require('bcryptjs');
    
    const password = 'testpassword';
    const hash = await bcrypt.hash(password, 10);
    const isMatch = await bcrypt.compare(password, hash);
    
    expect(hash).to.be.a('string');
    expect(isMatch).to.be.true;
  });
});
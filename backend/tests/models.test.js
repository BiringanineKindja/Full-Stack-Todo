const { expect } = require('chai');
const mongoose = require('mongoose');
const User = require('../models/User');
const Todo = require('../models/Todo');

describe('Database Models', () => {
  before(async () => {
    // Connect to test database
    await mongoose.connect('mongodb://127.0.0.1:27017/todo_app_test');
  });

  after(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
  });

  describe('User Model', () => {
    it('should create a user successfully', async () => {
      const userData = {
        email: 'test@example.com',
        password: 'Test123!@#',
        firstName: 'John',
        lastName: 'Doe'
      };

      const user = new User(userData);
      const savedUser = await user.save();

      expect(savedUser._id).to.exist;
      expect(savedUser.email).to.equal(userData.email);
      expect(savedUser.firstName).to.equal(userData.firstName);
      expect(savedUser.password).to.not.equal(userData.password); // Should be hashed
    });

    it('should not create user without required fields', async () => {
      const user = new User({ email: 'test@example.com' });
      
      try {
        await user.save();
        throw new Error('Should have failed');
      } catch (error) {
        expect(error).to.exist;
        expect(error.name).to.equal('ValidationError');
      }
    });

    it('should not allow duplicate emails', async () => {
      const userData = {
        email: 'duplicate@example.com',
        password: 'Test123!@#',
        firstName: 'John',
        lastName: 'Doe'
      };

      await User.create(userData);
      
      try {
        await User.create(userData);
        throw new Error('Should have failed');
      } catch (error) {
        expect(error).to.exist;
        expect(error.code).to.equal(11000);
      }
    });

    it('should compare passwords correctly', async () => {
      const user = new User({
        email: 'compare@example.com',
        password: 'Test123!@#',
        firstName: 'John',
        lastName: 'Doe'
      });

      await user.save();

      const isMatch = await user.comparePassword('Test123!@#');
      expect(isMatch).to.be.true;

      const isWrong = await user.comparePassword('wrong');
      expect(isWrong).to.be.false;
    });

    it('should generate auth token', async () => {
      const user = new User({
        email: 'token@example.com',
        password: 'Test123!@#',
        firstName: 'John',
        lastName: 'Doe'
      });

      await user.save();

      const token = user.generateAuthToken();
      expect(token).to.be.a('string');
    });
  });

  describe('Todo Model', () => {
    let user;

    beforeEach(async () => {
      user = await User.create({
        email: 'todouser@example.com',
        password: 'Test123!@#',
        firstName: 'Todo',
        lastName: 'User'
      });
    });

    it('should create a todo successfully', async () => {
      const todoData = {
        title: 'Test Todo',
        description: 'Test Description',
        assignedTo: user._id,
        createdBy: user._id
      };

      const todo = new Todo(todoData);
      const savedTodo = await todo.save();

      expect(savedTodo._id).to.exist;
      expect(savedTodo.title).to.equal(todoData.title);
      expect(savedTodo.status).to.equal('pending'); // Default value
      expect(savedTodo.priority).to.equal('medium'); // Default value
    });

    it('should not create todo without required fields', async () => {
      const todo = new Todo({ title: 'Test' }); // Missing assignedTo and createdBy
      
      try {
        await todo.save();
        throw new Error('Should have failed');
      } catch (error) {
        expect(error).to.exist;
        expect(error.name).to.equal('ValidationError');
      }
    });

    it('should validate enum fields', async () => {
      const todo = new Todo({
        title: 'Test Todo',
        status: 'invalid-status', // Invalid enum value
        priority: 'invalid-priority', // Invalid enum value
        assignedTo: user._id,
        createdBy: user._id
      });

      try {
        await todo.save();
        throw new Error('Should have failed');
      } catch (error) {
        expect(error).to.exist;
        expect(error.name).to.equal('ValidationError');
      }
    });
  });
});
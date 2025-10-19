// controllers/authController.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: '7d' }
  );
};

const authController = {
  // Register new user
  register: async (req, res) => {
    try {
      const { email, password, firstName, lastName, role = 'user', department } = req.body;
      
      console.log("📝 Register attempt for:", email);

      // Mock successful registration
      const newUser = {
        id: "65a3b5e26b345e00133a46cb",
        username: email.split('@')[0],
        email: email,
        firstName: firstName,
        lastName: lastName,
        role: role,
        department: department || 'General',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      res.status(201).json({
        success: true,
        message: `User registered successfully as ${role}!`,
        user: newUser
      });

    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json({
        success: false,
        message: 'Registration failed'
      });
    }
  },

  // Login user
  login: async (req, res) => {
    try {
      const { email, password } = req.body;
      
      console.log("🔐 Login attempt for:", email);
      
      // Mock successful login
      const user = {
        id: "65a3b5e26b345e00133a46ca",
        username: email.split('@')[0],
        email: email,
        firstName: "John",
        lastName: "Doe",
        role: email.includes('admin') ? 'admin' : email.includes('manager') ? 'manager' : 'user',
        department: "IT",
        permissions: [],
        lastLogin: new Date().toISOString(),
        createdAt: new Date().toISOString()
      };

      const token = generateToken(user.id);

      res.json({
        success: true,
        message: `Login successful! Welcome ${user.role} ${user.firstName}`,
        token: token,
        user: user
      });

    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({
        success: false,
        message: 'Login failed'
      });
    }
  },

  // Refresh token
  refreshToken: async (req, res) => {
    try {
      const newToken = generateToken(req.user?.id || "65a3b5e26b345e00133a46ca");
      
      res.json({
        success: true,
        message: "Token refreshed successfully",
        token: newToken
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Token refresh failed"
      });
    }
  },

  // Get user profile
  getProfile: async (req, res) => {
    try {
      res.json({
        success: true,
        message: "Profile retrieved successfully",
        user: {
          id: req.user?.id || "65a3b5e26b345e00133a46ca",
          username: "testuser",
          email: req.user?.email || "user@example.com",
          firstName: "John",
          lastName: "Doe",
          role: req.user?.role || "user",
          department: "IT",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to retrieve profile"
      });
    }
  },

  // Update profile
  updateProfile: async (req, res) => {
    try {
      const { firstName, lastName, department } = req.body;
      
      res.json({
        success: true,
        message: "Profile updated successfully",
        user: {
          id: req.user?.id || "65a3b5e26b345e00133a46ca",
          firstName: firstName || "UpdatedFirstName",
          lastName: lastName || "UpdatedLastName",
          department: department || "Updated Department",
          updatedAt: new Date().toISOString()
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to update profile"
      });
    }
  },

  // Change password
  changePassword: async (req, res) => {
    try {
      const { currentPassword, newPassword } = req.body;
      
      res.json({
        success: true,
        message: "Password changed successfully"
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to change password"
      });
    }
  },

  // Logout
  logout: async (req, res) => {
    try {
      res.json({
        success: true,
        message: "Logged out successfully"
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Logout failed"
      });
    }
  },

  // Delete account
  deleteAccount: async (req, res) => {
    try {
      res.json({
        success: true,
        message: "Account deleted successfully"
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to delete account"
      });
    }
  },

  // Get all users (Admin/Manager only)
  getUsers: async (req, res) => {
    try {
      const users = [
        {
          id: "65a3b5e26b345e00133a46ca",
          username: "admin",
          email: "admin@company.com",
          firstName: "Super",
          lastName: "Admin",
          role: "admin",
          department: "IT",
          isActive: true,
          createdAt: new Date().toISOString()
        },
        {
          id: "65a3b5e26b345e00133a46cb",
          username: "manager",
          email: "manager@company.com",
          firstName: "Jane",
          lastName: "Manager",
          role: "manager",
          department: "Operations",
          isActive: true,
          createdAt: new Date().toISOString()
        },
        {
          id: "65a3b5e26b345e00133a46cc",
          username: "user1",
          email: "user@example.com",
          firstName: "John",
          lastName: "Doe",
          role: "user",
          department: "Sales",
          isActive: true,
          createdAt: new Date().toISOString()
        }
      ];

      res.json({
        success: true,
        message: "Users retrieved successfully",
        data: users,
        pagination: {
          current: 1,
          total: 1,
          results: users.length,
          totalUsers: users.length
        }
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to retrieve users"
      });
    }
  },

  // Update user role (Admin only)
  updateUserRole: async (req, res) => {
    try {
      const { userId } = req.params;
      const { role } = req.body;

      res.json({
        success: true,
        message: `User role updated to ${role} successfully`,
        user: {
          id: userId,
          role: role,
          updatedAt: new Date().toISOString()
        }
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to update user role"
      });
    }
  }
};

module.exports = authController;
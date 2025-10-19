const User = require('../models/User');
const Todo = require('../models/Todo');
const { validationResult } = require('express-validator');

const userController = {
  // Get all users (Admin only)
  getUsers: async (req, res, next) => {
    try {
      const {
        page = 1,
        limit = 10,
        role,
        search
      } = req.query;

      let filter = {};

      if (role) filter.role = role;
      if (search) {
        filter.$or = [
          { firstName: { $regex: search, $options: 'i' } },
          { lastName: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } }
        ];
      }

      const users = await User.find(filter)
        .select('-password -refreshTokens -loginAttempts -lockUntil')
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .sort({ createdAt: -1 });

      const total = await User.countDocuments(filter);

      res.json({
        success: true,
        data: {
          users,
          pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total,
            pages: Math.ceil(total / limit)
          }
        }
      });
    } catch (error) {
      next(error);
    }
  },

  // Get user by ID
  getUser: async (req, res, next) => {
    try {
      const user = await User.findById(req.params.id)
        .select('-password -refreshTokens -loginAttempts -lockUntil');

      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      res.json({
        success: true,
        data: { user }
      });
    } catch (error) {
      next(error);
    }
  },

  // Update user (Admin only)
  updateUser: async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { firstName, lastName, role, isEmailVerified } = req.body;

      const user = await User.findByIdAndUpdate(
        req.params.id,
        {
          ...(firstName && { firstName }),
          ...(lastName && { lastName }),
          ...(role && { role }),
          ...(isEmailVerified !== undefined && { isEmailVerified })
        },
        { new: true, runValidators: true }
      ).select('-password -refreshTokens -loginAttempts -lockUntil');

      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      res.json({
        success: true,
        message: 'User updated successfully',
        data: { user }
      });
    } catch (error) {
      next(error);
    }
  },

  // Delete user (Admin only)
  deleteUser: async (req, res, next) => {
    try {
      const user = await User.findById(req.params.id);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      // Prevent admin from deleting themselves
      if (user._id.toString() === req.user._id.toString()) {
        return res.status(400).json({
          success: false,
          message: 'Cannot delete your own account'
        });
      }

      // Delete user's todos
      await Todo.deleteMany({
        $or: [
          { assignedTo: user._id },
          { createdBy: user._id }
        ]
      });

      await User.findByIdAndDelete(req.params.id);

      res.json({
        success: true,
        message: 'User deleted successfully'
      });
    } catch (error) {
      next(error);
    }
  },

  // Get user statistics
  getUserStats: async (req, res, next) => {
    try {
      const userStats = await Todo.aggregate([
        {
          $group: {
            _id: '$assignedTo',
            totalTodos: { $sum: 1 },
            completedTodos: {
              $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
            },
            inProgressTodos: {
              $sum: { $cond: [{ $eq: ['$status', 'in-progress'] }, 1, 0] }
            },
            pendingTodos: {
              $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] }
            },
            highPriorityTodos: {
              $sum: { $cond: [{ $eq: ['$priority', 'high'] }, 1, 0] }
            },
            overdueTodos: {
              $sum: {
                $cond: [
                  {
                    $and: [
                      { $ne: ['$status', 'completed'] },
                      { $lt: ['$dueDate', new Date()] }
                    ]
                  },
                  1,
                  0
                ]
              }
            }
          }
        },
        {
          $lookup: {
            from: 'users',
            localField: '_id',
            foreignField: '_id',
            as: 'user'
          }
        },
        {
          $unwind: '$user'
        },
        {
          $project: {
            'user.password': 0,
            'user.refreshTokens': 0,
            'user.loginAttempts': 0,
            'user.lockUntil': 0
          }
        }
      ]);

      res.json({
        success: true,
        data: { userStats }
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = userController;
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 30
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  firstName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  lastName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  role: {
    type: String,
    enum: ['user', 'manager', 'admin'],
    default: 'user'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  department: {
    type: String,
    default: 'General'
  },
  permissions: [{
    type: String,
    enum: [
      // User permissions
      'todo:create', 'todo:read', 'todo:update', 'todo:delete:own',
      // Manager permissions  
      'todo:delete:any', 'user:read', 'user:update:profile',
      // Admin permissions
      'user:create', 'user:update:role', 'user:delete', 'user:read:all',
      'system:config', 'audit:read'
    ]
  }],
  lastLogin: {
    type: Date
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Method to check password
userSchema.methods.correctPassword = async function(candidatePassword, userPassword) {
  return await bcrypt.compare(candidatePassword, userPassword);
};

// Method to get role hierarchy level
userSchema.methods.getRoleLevel = function() {
  const roleLevels = { user: 1, manager: 2, admin: 3 };
  return roleLevels[this.role] || 0;
};

// Method to check if user has permission
userSchema.methods.hasPermission = function(permission) {
  return this.permissions.includes(permission) || this.role === 'admin';
};

// Method to check if user can manage another user
userSchema.methods.canManageUser = function(targetUser) {
  if (this.role === 'admin') return true;
  if (this.role === 'manager' && targetUser.role === 'user') return true;
  return false;
};

// Static method to get default permissions for role
userSchema.statics.getDefaultPermissions = function(role) {
  const defaultPermissions = {
    user: [
      'todo:create', 'todo:read', 'todo:update', 'todo:delete:own'
    ],
    manager: [
      'todo:create', 'todo:read', 'todo:update', 'todo:delete:own',
      'todo:delete:any', 'user:read', 'user:update:profile'
    ],
    admin: [
      'todo:create', 'todo:read', 'todo:update', 'todo:delete:own',
      'todo:delete:any', 'user:create', 'user:read', 'user:read:all',
      'user:update:profile', 'user:update:role', 'user:delete',
      'system:config', 'audit:read'
    ]
  };
  return defaultPermissions[role] || defaultPermissions.user;
};

module.exports = mongoose.model('User', userSchema);
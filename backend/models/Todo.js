const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: 200
  },
  description: {
    type: String,
    trim: true,
    maxlength: 1000
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'completed'],
    default: 'pending'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  dueDate: {
    type: Date,
    validate: {
      validator: function(v) {
        return !v || v > Date.now();
      },
      message: 'Due date must be in the future'
    }
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  assignedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category: {
    type: String,
    trim: true,
    maxlength: 50
  },
  tags: [{
    type: String,
    trim: true,
    maxlength: 30
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  completedAt: Date,
  estimatedHours: Number,
  actualHours: Number,
  attachments: [{
    filename: String,
    originalName: String,
    mimetype: String,
    size: Number,
    url: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  comments: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    comment: {
      type: String,
      required: true,
      maxlength: 500
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

// Indexes for better query performance
todoSchema.index({ assignedTo: 1, status: 1 });
todoSchema.index({ assignedBy: 1 });
todoSchema.index({ dueDate: 1 });
todoSchema.index({ priority: 1 });
todoSchema.index({ category: 1 });
todoSchema.index({ tags: 1 });
todoSchema.index({ createdAt: -1 });

// Text search index
todoSchema.index({
  title: 'text',
  description: 'text',
  category: 'text',
  tags: 'text'
});

// Pre-save middleware to set completedAt
todoSchema.pre('save', function(next) {
  if (this.status === 'completed' && !this.completedAt) {
    this.completedAt = new Date();
  } else if (this.status !== 'completed' && this.completedAt) {
    this.completedAt = undefined;
  }
  next();
});

// Static method for search
todoSchema.statics.search = function(query, filters = {}) {
  const searchQuery = {
    $text: { $search: query }
  };
  
  return this.find({ ...searchQuery, ...filters })
    .sort({ score: { $meta: 'textScore' } })
    .populate('assignedTo', 'firstName lastName email')
    .populate('assignedBy', 'firstName lastName email')
    .populate('createdBy', 'firstName lastName email');
};

// Instance method to check if user can modify
todoSchema.methods.canModify = function(userId, userRole) {
  if (userRole === 'admin') return true;
  if (userRole === 'manager' && this.assignedTo.toString() !== userId) return true;
  return this.assignedTo.toString() === userId;
};

module.exports = mongoose.model('Todo', todoSchema);
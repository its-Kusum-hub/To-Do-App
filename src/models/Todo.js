const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters']
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters']
    },
    category: {
      type: [String],
      default: []
    },
    tags: {
      type: [String],
      default: []
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
      lowercase: true
    },
    dueDate: {
      type: Date,
      default: null
    },
    status: {
      type: String,
      enum: ['pending', 'completed'],
      default: 'pending',
      lowercase: true
    }
  },
  {
    timestamps: true
  }
);

// Index for better query performance
todoSchema.index({ status: 1, priority: 1, dueDate: 1 });

const Todo = mongoose.model('Todo', todoSchema);

module.exports = Todo;

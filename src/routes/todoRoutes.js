const express = require('express');
const { body } = require('express-validator');
const {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
  toggleTodoStatus
} = require('../controllers/todoController');

const router = express.Router();

// Validation rules for creating/updating todos
const todoValidationRules = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 100 })
    .withMessage('Title cannot exceed 100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters'),
  body('category')
    .optional()
    .isArray()
    .withMessage('Category must be an array'),
  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high'])
    .withMessage('Priority must be one of: low, medium, high'),
  body('dueDate')
    .optional()
    .isString()
    .withMessage('Due date must be a valid date'),
  body('status')
    .optional()
    .isIn(['pending', 'completed'])
    .withMessage('Status must be either pending or completed')
];

// Routes

// Get all todos (with optional filtering)
router.get('/', getAllTodos);

// Create a new todo
router.post('/', todoValidationRules, createTodo);

// Get a single todo by ID
router.get('/:id', getTodoById);

// Update a todo by ID
router.put('/:id', todoValidationRules, updateTodo);

// Delete a todo by ID
router.delete('/:id', deleteTodo);

// Toggle todo status (pending/completed)
router.patch('/:id/status', toggleTodoStatus);

module.exports = router;

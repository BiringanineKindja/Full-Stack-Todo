const express = require('express');
const { body, param, query } = require('express-validator');
const userController = require('../controllers/userController');
const { auth, authorize } = require('../middleware/auth');
const { handleValidationErrors, validateObjectId } = require('../middleware/validation');
const { apiLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

// Validation rules
const updateUserValidation = [
  param('id')
    .custom(validateObjectId)
    .withMessage('Invalid user ID'),
  body('firstName')
    .optional()
    .trim()
    .isLength({ min: 1, max: 50 })
    .withMessage('First name must be between 1 and 50 characters'),
  body('lastName')
    .optional()
    .trim()
    .isLength({ min: 1, max: 50 })
    .withMessage('Last name must be between 1 and 50 characters'),
  body('role')
    .optional()
    .isIn(['admin', 'manager', 'user'])
    .withMessage('Role must be admin, manager, or user'),
  body('isEmailVerified')
    .optional()
    .isBoolean()
    .withMessage('isEmailVerified must be a boolean')
];

const queryValidation = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  query('role')
    .optional()
    .isIn(['admin', 'manager', 'user'])
    .withMessage('Invalid role')
];

// Apply auth middleware to all routes
router.use(auth);
router.use(apiLimiter);

// Admin only routes
router.get('/', authorize('admin'), queryValidation, handleValidationErrors, userController.getUsers);
router.get('/stats', authorize('admin'), userController.getUserStats);
router.get('/:id', 
  authorize('admin'),
  param('id').custom(validateObjectId).withMessage('Invalid user ID'),
  handleValidationErrors,
  userController.getUser
);
router.put('/:id', 
  authorize('admin'),
  updateUserValidation,
  handleValidationErrors,
  userController.updateUser
);
router.delete('/:id', 
  authorize('admin'),
  param('id').custom(validateObjectId).withMessage('Invalid user ID'),
  handleValidationErrors,
  userController.deleteUser
);

module.exports = router;

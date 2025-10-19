// routes/todos.js
const express = require('express');
const todoController = require('../controllers/todoController');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.use(auth);

// Basic CRUD operations only (remove advanced features for now)
router.post('/', todoController.createTodo);
router.get('/', todoController.getTodos);
router.get('/stats', todoController.getStats);
router.get('/:id', todoController.getTodoById);
router.put('/:id', todoController.updateTodo);
router.delete('/:id', todoController.deleteTodo);

// Remove these advanced routes for now to fix the error:
// router.post('/:id/comments', todoController.addComment);
// router.post('/:id/assign', todoController.assignUser);

module.exports = router;
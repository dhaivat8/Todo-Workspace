const express = require('express');
const taskController = require('../controllers/taskController');
const validateTask = require('../validators/taskValidator');
const authorize = require('../middlewares/roleMiddleware');

const router = express.Router();

// Create a new task
router.post('/', authorize(['admin', 'user']), validateTask, taskController.createTask);

// Get all tasks
router.get('/', authorize(['admin', 'user']), taskController.getAllTasks);

// Get a specific task by ID
router.get('/:id', authorize(['admin', 'user']), taskController.getTaskById);

// Update a task
router.put('/:id', authorize(['admin', 'user']), validateTask, taskController.updateTask);

// Soft delete a task
router.delete('/:id', authorize(['admin', 'user']), taskController.softDeleteTask);

// Get tasks with filtering, pagination, and sorting
router.get('/filter', authorize(['admin', 'user']), taskController.filterTasks);

module.exports = router;
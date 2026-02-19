const TaskService = require('../services/taskService');
const { validationResult } = require('express-validator');

// Create a new task
exports.createTask = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const task = await TaskService.createTask(req.body);
        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ message: 'Error creating task', error });
    }
};

// Get all tasks (alias for getTasks)
exports.getAllTasks = async (req, res) => {
    return exports.getTasks(req, res);
};

// Get all tasks with filtering, pagination, and sorting
exports.getTasks = async (req, res) => {
    const { filter, page, limit, sort } = req.query;

    try {
        const tasks = await TaskService.getTasks(filter, page, limit, sort);
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving tasks', error });
    }
};

// Update a task
exports.updateTask = async (req, res) => {
    const { id } = req.params;

    try {
        const updatedTask = await TaskService.updateTask(id, req.body);
        if (!updatedTask) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(500).json({ message: 'Error updating task', error });
    }
};

// Soft delete a task
exports.deleteTask = async (req, res) => {
    const { id } = req.params;

    try {
        const deletedTask = await TaskService.softDeleteTask(id);
        if (!deletedTask) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.status(200).json({ message: 'Task deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting task', error });
    }
};

// Soft delete alias (must be after deleteTask is defined)
exports.softDeleteTask = exports.deleteTask;

// Get tasks with filtering (alias for getTasks)
exports.filterTasks = exports.getTasks;

// Get a task by ID
exports.getTaskById = async (req, res) => {
    const { id } = req.params;

    try {
        const task = await TaskService.getTaskById(id);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving task', error });
    }
};
const Task = require('../models/task');

// Create a new task
const createTask = async (taskData) => {
    const task = new Task(taskData);
    return await task.save();
};

// Get all tasks with filtering, pagination, and sorting
const getTasks = async (filter, options) => {
    const { page = 1, limit = 10, sort = {} } = options;
    const tasks = await Task.find(filter)
        .sort(sort)
        .skip((page - 1) * limit)
        .limit(limit);
    const total = await Task.countDocuments(filter);
    return { tasks, total };
};

// Get a task by ID
const getTaskById = async (taskId) => {
    return await Task.findById(taskId);
};

// Update a task with optimistic locking
const updateTask = async (taskId, updateData, version) => {
    return await Task.findOneAndUpdate(
        { _id: taskId, __v: version },
        { $set: updateData },
        { new: true }
    );
};

// Soft delete a task
const softDeleteTask = async (taskId) => {
    return await Task.findByIdAndUpdate(taskId, { deleted: true });
};

// Permanently delete a task after a scheduled time
const permanentDeleteTask = async (taskId) => {
    return await Task.findByIdAndDelete(taskId);
};

// Get tasks by tenant ID
const getTasksByTenantId = async (tenantId, options) => {
    return await getTasks({ tenantId }, options);
};

module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    softDeleteTask,
    permanentDeleteTask,
    getTasksByTenantId,
};
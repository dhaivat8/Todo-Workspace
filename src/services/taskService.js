const Task = require('../models/task');
const TaskRepository = require('../repositories/taskRepository');
const AuditLog = require('../models/auditLog');

const createTask = async (taskData) => {
    const task = new Task(taskData);
    await TaskRepository.save(task);
    await logActivity('create', task);
    return task;
};

const updateTask = async (taskId, taskData) => {
    const task = await TaskRepository.findById(taskId);
    if (!task) throw new Error('Task not found');
    
    Object.assign(task, taskData);
    await TaskRepository.update(task);
    await logActivity('update', task);
    return task;
};

const deleteTask = async (taskId) => {
    const task = await TaskRepository.findById(taskId);
    if (!task) throw new Error('Task not found');
    
    task.isDeleted = true; // Soft delete
    await TaskRepository.update(task);
    await logActivity('delete', task);
    return task;
};

const getTask = async (taskId) => {
    return await TaskRepository.findById(taskId);
};

const getTasks = async (filter, pagination) => {
    return await TaskRepository.find(filter, pagination);
};

const logActivity = async (action, task) => {
    const log = new AuditLog({
        action,
        taskId: task._id,
        timestamp: new Date(),
    });
    await log.save();
};

module.exports = {
    createTask,
    updateTask,
    deleteTask,
    getTask,
    getTasks,
};
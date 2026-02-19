const User = require('../models/user');
const userRepository = require('../repositories/userRepository');
const jwtUtils = require('../utils/jwtUtils');
const logger = require('../utils/logger');

// Create a new user
exports.createUser = async (req, res) => {
    try {
        const userData = req.body;
        const newUser = await userRepository.createUser(userData);
        res.status(201).json(newUser);
    } catch (error) {
        logger.error('Error creating user: ', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

// Get user by ID
exports.getUserById = async (req, res) => {
    try {
        const userId = req.params.id;
        const user = await userRepository.getUserById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user);
    } catch (error) {
        logger.error('Error fetching user: ', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.getUser = exports.getUserById;

// Update user information
exports.updateUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const updatedData = req.body;
        const updatedUser = await userRepository.updateUser(userId, updatedData);
        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(updatedUser);
    } catch (error) {
        logger.error('Error updating user: ', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

// Delete user (soft delete)
exports.deleteUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const result = await userRepository.deleteUser(userId);
        if (!result) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(204).send();
    } catch (error) {
        logger.error('Error deleting user: ', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

// Get all users with filtering, pagination, and sorting
exports.getAllUsers = async (req, res) => {
    try {
        const { page, limit, sortBy, filter } = req.query;
        const users = await userRepository.getAllUsers({ page, limit, sortBy, filter });
        res.status(200).json(users);
    } catch (error) {
        logger.error('Error fetching users: ', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};
const User = require('../models/user');

// Create a new user
const createUser = async (userData) => {
    const user = new User(userData);
    return await user.save();
};

// Get a user by ID
const getUserById = async (userId) => {
    return await User.findById(userId).populate('workspaces');
};

// Update a user by ID
const updateUser = async (userId, updateData) => {
    return await User.findByIdAndUpdate(userId, updateData, { new: true });
};

// Delete a user by ID (soft delete)
const deleteUser = async (userId) => {
    return await User.findByIdAndUpdate(userId, { deleted: true }, { new: true });
};

// Get all users with filtering, pagination, and sorting
const getAllUsers = async (filter, options) => {
    const { page = 1, limit = 10, sort = {} } = options;
    const users = await User.find(filter)
        .sort(sort)
        .skip((page - 1) * limit)
        .limit(limit);
    const total = await User.countDocuments(filter);
    return { users, total };
};

module.exports = {
    createUser,
    getUserById,
    updateUser,
    deleteUser,
    getAllUsers,
};
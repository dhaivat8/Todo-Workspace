const User = require('../models/user');
const Tenant = require('../models/tenant');
const userRepository = require('../repositories/userRepository');
const jwtUtils = require('../utils/jwtUtils');

const createUser = async (userData) => {
    const user = new User(userData);
    return await userRepository.createUser(user);
};

const getUserById = async (userId) => {
    return await userRepository.findUserById(userId);
};

const updateUser = async (userId, userData) => {
    return await userRepository.updateUser(userId, userData);
};

const deleteUser = async (userId) => {
    return await userRepository.softDeleteUser(userId);
};

const assignUserToTenant = async (userId, tenantId) => {
    const tenant = await Tenant.findById(tenantId);
    if (!tenant) {
        throw new Error('Tenant not found');
    }
    return await userRepository.assignUserToTenant(userId, tenantId);
};

const getUsersByTenant = async (tenantId, paginationOptions) => {
    return await userRepository.findUsersByTenant(tenantId, paginationOptions);
};

const authenticateUser = async (email, password) => {
    const user = await userRepository.findUserByEmail(email);
    if (!user || !(await user.comparePassword(password))) {
        throw new Error('Invalid credentials');
    }
    return jwtUtils.generateToken(user);
};

module.exports = {
    createUser,
    getUserById,
    updateUser,
    deleteUser,
    assignUserToTenant,
    getUsersByTenant,
    authenticateUser,
};
const Tenant = require('../models/tenant');

// Create a new tenant
const createTenant = async (tenantData) => {
    const tenant = new Tenant(tenantData);
    return await tenant.save();
};

// Get all tenants with pagination and filtering
const getTenants = async (filter, options) => {
    const { page = 1, limit = 10 } = options;
    const tenants = await Tenant.find(filter)
        .skip((page - 1) * limit)
        .limit(limit);
    const total = await Tenant.countDocuments(filter);
    return { tenants, total };
};

// Get a tenant by ID
const getTenantById = async (tenantId) => {
    return await Tenant.findById(tenantId);
};

// Update a tenant by ID
const updateTenant = async (tenantId, updateData) => {
    return await Tenant.findByIdAndUpdate(tenantId, updateData, { new: true });
};

// Soft delete a tenant by ID
const softDeleteTenant = async (tenantId) => {
    return await Tenant.findByIdAndUpdate(tenantId, { deleted: true }, { new: true });
};

// Permanently delete a tenant by ID
const deleteTenant = async (tenantId) => {
    return await Tenant.findByIdAndDelete(tenantId);
};

// Restore a soft-deleted tenant
const restoreTenant = async (tenantId) => {
    return await Tenant.findByIdAndUpdate(tenantId, { deleted: false }, { new: true });
};

module.exports = {
    createTenant,
    getTenants,
    getTenantById,
    updateTenant,
    softDeleteTenant,
    deleteTenant,
    restoreTenant,
};
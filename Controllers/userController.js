const User = require('../models/User');
const { sendSuccess, sendError, sendCreated, sendNotFound, sendBadRequest } = require('../utils/responseHelper');

const createUser = async (req, res) => {
    try {
        const { email, name, role, created_at, last_log_in } = req.body;
        
        if (!email) {
            return sendBadRequest(res, 'Email is required');
        }

        const existingUser = await User.findByEmail(email);
        if (existingUser) {
            // User already exists: update last_log_in
            const updateResult = await User.updateLastLogin(email);
            if (updateResult.modifiedCount === 0) {
                return sendError(res, 'Failed to update last login', 500);
            }
            return sendSuccess(res, { inserted: false }, 'User already exists. Last login updated.');
        }

        // Create new user
        const userData = { name, email, role, created_at, last_log_in };
        const result = await User.create(userData);
        
        return sendCreated(res, { inserted: true, userId: result.insertedId }, 'User created successfully');

    } catch (error) {
        console.error('Error inserting/updating user:', error);
        return sendError(res, 'Internal Server Error', 500, error);
    }
};

const getUserRole = async (req, res) => {
    try {
        const email = req.params.email;
        if (!email) {
            return sendBadRequest(res, 'Email is required');
        }
        
        const user = await User.findByEmail(email);
        if (!user) {
            return sendNotFound(res, 'User not found');
        }
        
        return sendSuccess(res, { role: user.role || 'user' }, 'User role retrieved successfully');
    } catch (error) {
        console.error('Error getting user role:', error);
        return sendError(res, 'Failed to get role', 500, error);
    }
};const updateUserRole = async (req, res) => {
    try {
        const email = req.params.email;
        const { role } = req.body;

        if (!role) {
            return sendBadRequest(res, "Role is required");
        }

        const result = await User.updateRole(email, role);

        if (result.modifiedCount > 0) {
            return sendSuccess(res, null, "User role updated successfully");
        } else {
            return sendNotFound(res, "User not found or role unchanged");
        }
    } catch (error) {
        console.error("Failed to update user role:", error);
        return sendError(res, "Internal server error", 500, error);
    }
};

const getAllUsers = async (req, res) => {
    try {
        const { role } = req.query;
        const users = await User.findByRole(role);
        return sendSuccess(res, users, 'Users retrieved successfully');
    } catch (error) {
        console.error('Error getting users:', error);
        return sendError(res, 'Failed to get users', 500, error);
    }
};

const getUserStats = async (req, res) => {
    try {
        const totalUsers = await User.getTotalCount();
        const totalMembers = await User.getMemberCount();

        return sendSuccess(res, { totalUsers, totalMembers }, 'User statistics retrieved successfully');
    } catch (error) {
        return sendError(res, 'Failed to fetch user statistics', 500, error);
    }
};

module.exports = {
    createUser,
    getUserRole,
    updateUserRole,
    getAllUsers,
    getUserStats
};
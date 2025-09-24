// Validation utility functions

const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const validateRequired = (value, fieldName) => {
    if (!value || (typeof value === 'string' && value.trim() === '')) {
        throw new Error(`${fieldName} is required`);
    }
    return true;
};

const validateObjectId = (id) => {
    const objectIdRegex = /^[0-9a-fA-F]{24}$/;
    return objectIdRegex.test(id);
};

const validateRole = (role) => {
    const validRoles = ['admin', 'member', 'user'];
    return validRoles.includes(role);
};

const validatePagination = (page, limit) => {
    const parsedPage = parseInt(page) || 1;
    const parsedLimit = parseInt(limit) || 10;
    
    return {
        page: Math.max(1, parsedPage),
        limit: Math.min(100, Math.max(1, parsedLimit)) // Max 100 items per page
    };
};

module.exports = {
    validateEmail,
    validateRequired,
    validateObjectId,
    validateRole,
    validatePagination
};
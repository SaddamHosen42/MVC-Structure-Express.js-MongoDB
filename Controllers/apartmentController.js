const Apartment = require('../models/Apartment');
const { sendSuccess, sendError } = require('../utils/responseHelper');

const getAllApartments = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 6;
        const min = parseInt(req.query.min) || 0;
        const max = parseInt(req.query.max) || Infinity;

        const result = await Apartment.findAll(page, limit, min, max);
        return sendSuccess(res, result, 'Apartments retrieved successfully');
    } catch (error) {
        console.error('Error fetching apartments:', error);
        return sendError(res, 'Failed to fetch apartments', 500, error);
    }
};

const updateApartmentStatus = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await Apartment.updateStatus(id, "unavailable");
        return sendSuccess(res, result, 'Apartment status updated successfully');
    } catch (error) {
        console.error("Failed to update apartment status", error);
        return sendError(res, "Failed to update apartment status", 500, error);
    }
};

const getApartmentStats = async (req, res) => {
    try {
        const stats = await Apartment.getStats();
        return sendSuccess(res, stats, 'Apartment statistics retrieved successfully');
    } catch (error) {
        return sendError(res, 'Failed to fetch apartment statistics', 500, error);
    }
};

module.exports = {
    getAllApartments,
    updateApartmentStatus,
    getApartmentStats
};
const Agreement = require('../models/Agreement');
const { sendSuccess, sendError, sendCreated, sendBadRequest } = require('../utils/responseHelper');

const createAgreement = async (req, res) => {
    try {
        const agreementData = req.body;

        // Prevent duplicate agreement for same user and apartment
        const existing = await Agreement.findByUserEmail(agreementData.userEmail);

        if (existing) {
            return sendBadRequest(res, 'You have already applied for one apartment.');
        }

        const result = await Agreement.create(agreementData);
        return sendCreated(res, { insertedId: result.insertedId }, "Agreement request submitted");
    } catch (error) {
        console.error("Error creating agreement:", error);
        return sendError(res, "Failed to submit agreement", 500, error);
    }
};

const getAllAgreements = async (req, res) => {
    try {
        const email = req.query.email;
        const agreements = await Agreement.findAll(email);
        return sendSuccess(res, agreements, 'Agreements retrieved successfully');
    } catch (error) {
        console.error('Error fetching agreements:', error);
        return sendError(res, 'Failed to fetch agreements', 500, error);
    }
};

const updateAgreementStatus = async (req, res) => {
    try {
        const id = req.params.id;
        const { status, acceptDate } = req.body;
        
        const result = await Agreement.updateStatus(id, status, acceptDate);
        return sendSuccess(res, result, 'Agreement status updated successfully');
    } catch (error) {
        console.error("Failed to update agreement status", error);
        return sendError(res, "Failed to update agreement status", 500, error);
    }
};

const getAgreementStats = async (req, res) => {
    try {
        const pending = await Agreement.getPendingCount();
        return sendSuccess(res, { pending }, 'Agreement statistics retrieved successfully');
    } catch (error) {
        return sendError(res, 'Failed to fetch agreement statistics', 500, error);
    }
};

module.exports = {
    createAgreement,
    getAllAgreements,
    updateAgreementStatus,
    getAgreementStats
};
const Announcement = require('../models/Announcement');
const { sendSuccess, sendError, sendCreated, sendNotFound } = require('../utils/responseHelper');

const createAnnouncement = async (req, res) => {
    try {
        const announcementData = req.body;
        const result = await Announcement.create(announcementData);
        return sendCreated(res, { insertedId: result.insertedId }, "Announcement created");
    } catch (error) {
        console.error("Error creating announcement:", error);
        return sendError(res, "Failed to create announcement", 500, error);
    }
};

const getAllAnnouncements = async (req, res) => {
    try {
        const result = await Announcement.findAll();
        return sendSuccess(res, result, 'Announcements retrieved successfully');
    } catch (error) {
        return sendError(res, "Failed to fetch announcements", 500, error);
    }
};

const deleteAnnouncement = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await Announcement.deleteById(id);
        
        if (result.deletedCount === 1) {
            return sendSuccess(res, null, "Announcement deleted successfully");
        } else {
            return sendNotFound(res, "Announcement not found");
        }
    } catch (error) {
        console.error("Failed to delete announcement:", error);
        return sendError(res, "Failed to delete announcement", 500, error);
    }
};

const getAnnouncementStats = async (req, res) => {
    try {
        const total = await Announcement.getTotalCount();
        return sendSuccess(res, { total }, 'Announcement statistics retrieved successfully');
    } catch (error) {
        return sendError(res, 'Failed to fetch announcement statistics', 500, error);
    }
};

module.exports = {
    createAnnouncement,
    getAllAnnouncements,
    deleteAnnouncement,
    getAnnouncementStats
};
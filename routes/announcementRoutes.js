const express = require('express');
const router = express.Router();
const announcementController = require('../Controllers/announcementController');
const verifyJWT = require('../middleware/auth');
const { verifyAdmin } = require('../middleware/roleAuth');

// POST: Create announcement
router.post('/', verifyJWT, verifyAdmin, announcementController.createAnnouncement);

// GET: Get all announcements
router.get('/', verifyJWT, announcementController.getAllAnnouncements);

// DELETE: Delete announcement
router.delete('/:id', verifyJWT, verifyAdmin, announcementController.deleteAnnouncement);

// GET: Get announcement statistics (must be before /:id route)
router.get('/stats', announcementController.getAnnouncementStats);

module.exports = router;
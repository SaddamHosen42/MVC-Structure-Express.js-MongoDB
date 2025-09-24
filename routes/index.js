const express = require('express');
const router = express.Router();

// Import all route modules
const userRoutes = require('./userRoutes');
const apartmentRoutes = require('./apartmentRoutes');
const agreementRoutes = require('./agreementRoutes');
const announcementRoutes = require('./announcementRoutes');
const couponRoutes = require('./couponRoutes');
const paymentRoutes = require('./paymentRoutes');

// Mount routes
router.use('/users', userRoutes);
router.use('/apartments', apartmentRoutes);
router.use('/agreements', agreementRoutes);
router.use('/announcements', announcementRoutes);
router.use('/coupons', couponRoutes);
router.use('/payments', paymentRoutes);

module.exports = router;
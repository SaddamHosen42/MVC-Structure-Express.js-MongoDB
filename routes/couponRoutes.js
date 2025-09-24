const express = require('express');
const router = express.Router();
const couponController = require('../Controllers/couponController');
const verifyJWT = require('../middleware/auth');
const { verifyAdmin } = require('../middleware/roleAuth');

// POST: Create a new coupon
router.post('/', verifyJWT, verifyAdmin, couponController.createCoupon);

// GET: Get all coupons
router.get('/', couponController.getAllCoupons);

// DELETE: Delete coupon
router.delete('/:id', verifyJWT, verifyAdmin, couponController.deleteCoupon);

// PATCH: Toggle coupon availability
router.patch('/:id/availability', verifyJWT, verifyAdmin, couponController.toggleCouponAvailability);

// GET: Get coupon statistics (must be before /validate/:code and /:id routes)
router.get('/stats', couponController.getCouponStats);

// GET: Validate coupon code
router.get('/validate/:code', couponController.validateCoupon);

module.exports = router;
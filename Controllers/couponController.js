const Coupon = require('../models/Coupon');
const { sendSuccess, sendError, sendCreated, sendNotFound, sendBadRequest } = require('../utils/responseHelper');

const createCoupon = async (req, res) => {
    try {
        const couponData = req.body;

        // Check if coupon code already exists
        const existingCoupon = await Coupon.findByCode(couponData.code);
        if (existingCoupon) {
            return sendBadRequest(res, 'Coupon code already exists');
        }

        const result = await Coupon.create(couponData);
        return sendCreated(res, result, 'Coupon created successfully');
    } catch (error) {
        return sendError(res, 'Failed to create coupon', 500, error);
    }
};

const getAllCoupons = async (req, res) => {
    try {
        const coupons = await Coupon.findAll();
        return sendSuccess(res, coupons, 'Coupons retrieved successfully');
    } catch (error) {
        console.error('Error fetching coupons:', error);
        return sendError(res, 'Failed to fetch coupons', 500, error);
    }
};

const deleteCoupon = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await Coupon.deleteById(id);
        
        if (result.deletedCount === 1) {
            return sendSuccess(res, null, "Coupon deleted successfully");
        } else {
            return sendNotFound(res, "Coupon not found");
        }
    } catch (error) {
        console.error("Failed to delete coupon:", error);
        return sendError(res, "Failed to delete coupon", 500, error);
    }
};

const toggleCouponAvailability = async (req, res) => {
    try {
        const { id } = req.params;
        const { isAvailable } = req.body;

        const result = await Coupon.updateAvailability(id, isAvailable);
        
        if (result.matchedCount === 0) {
            return sendNotFound(res, 'Coupon not found');
        }
        
        return sendSuccess(res, null, 'Coupon availability updated successfully');
    } catch (error) {
        return sendError(res, 'Failed to update coupon availability', 500, error);
    }
};

const validateCoupon = async (req, res) => {
    try {
        const code = req.params.code;
        const coupon = await Coupon.findByCode(code);
        
        if (!coupon) {
            return sendNotFound(res, "Coupon not found");
        }
        
        if (!coupon.isAvailable) {
            return sendBadRequest(res, "Coupon is not available");
        }
        
        return sendSuccess(res, {
            valid: true,
            coupon: {
                code: coupon.code,
                discount: coupon.discount,
                description: coupon.description,
            }
        }, "Coupon is valid");

    } catch (error) {
        console.error("Error validating coupon:", error);
        return sendError(res, "Internal server error", 500, error);
    }
};

const getCouponStats = async (req, res) => {
    try {
        const active = await Coupon.getActiveCount();
        return sendSuccess(res, { active }, 'Coupon statistics retrieved successfully');
    } catch (error) {
        return sendError(res, 'Failed to fetch coupon statistics', 500, error);
    }
};

module.exports = {
    createCoupon,
    getAllCoupons,
    deleteCoupon,
    toggleCouponAvailability,
    validateCoupon,
    getCouponStats
};
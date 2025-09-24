const express = require('express');
const router = express.Router();
const apartmentController = require('../Controllers/apartmentController');
const verifyJWT = require('../middleware/auth');
const { verifyAdmin } = require('../middleware/roleAuth');

// GET: Get all apartments (with pagination and price filtering)
router.get('/', apartmentController.getAllApartments);

// PATCH: Update apartment status to unavailable
router.patch('/:id', verifyJWT, apartmentController.updateApartmentStatus);

// GET: Get apartment statistics (must be before /:id route)
router.get('/stats', verifyJWT, verifyAdmin, apartmentController.getApartmentStats);

module.exports = router;
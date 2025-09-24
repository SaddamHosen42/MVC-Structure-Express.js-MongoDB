const express = require('express');
const router = express.Router();
const agreementController = require('../Controllers/agreementController');
const verifyJWT = require('../middleware/auth');
const { verifyAdmin } = require('../middleware/roleAuth');

// POST: Create a new agreement
router.post('/', verifyJWT, agreementController.createAgreement);

// GET: Get all agreements or filter by user email
router.get('/', verifyJWT, agreementController.getAllAgreements);

// PATCH: Update agreement status
router.patch('/status/:id', verifyJWT, verifyAdmin, agreementController.updateAgreementStatus);

// GET: Get agreement statistics (must be before /status/:id route)
router.get('/stats', agreementController.getAgreementStats);

module.exports = router;
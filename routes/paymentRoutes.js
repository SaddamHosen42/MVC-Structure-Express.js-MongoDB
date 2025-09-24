const express = require('express');
const router = express.Router();
const paymentController = require('../Controllers/paymentController');
const verifyJWT = require('../middleware/auth');
const { verifyMember } = require('../middleware/roleAuth');

// POST: Create payment intent (must be before / route)
router.post('/create-payment-intent', paymentController.createPaymentIntent);

// POST: Save payment details
router.post('/', verifyJWT, verifyMember, paymentController.savePayment);

// GET: Get payment history by user email
router.get('/', verifyJWT, verifyMember, paymentController.getPaymentHistory);

module.exports = router;
const Payment = require('../models/Payment');
const Stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const { sendSuccess, sendError, sendCreated, sendBadRequest } = require('../utils/responseHelper');

const createPaymentIntent = async (req, res) => {
    try {
        const amountInCents = req.body.amountInCents;
        
        const paymentIntent = await Stripe.paymentIntents.create({
            amount: amountInCents,
            currency: 'usd',
            payment_method_types: ['card'],
        });
        
        return sendSuccess(res, { clientSecret: paymentIntent.client_secret }, 'Payment intent created successfully');
    } catch (error) {
        console.error('Error creating payment intent:', error);
        return sendError(res, 'Failed to create payment intent', 500, error);
    }
};

const savePayment = async (req, res) => {
    try {
        const paymentInfo = req.body;
        const result = await Payment.create(paymentInfo);
        return sendCreated(res, { insertedId: result.insertedId }, 'Payment saved successfully');
    } catch (error) {
        return sendError(res, 'Failed to save payment', 500, error);
    }
};

const getPaymentHistory = async (req, res) => {
    try {
        const email = req.query.email;
        if (!email) {
            return sendBadRequest(res, 'Email is required');
        }
        
        const payments = await Payment.findByUserEmail(email);
        return sendSuccess(res, payments, 'Payment history retrieved successfully');
    } catch (error) {
        console.error('Error fetching payments:', error);
        return sendError(res, 'Failed to fetch payments', 500, error);
    }
};

module.exports = {
    createPaymentIntent,
    savePayment,
    getPaymentHistory
};
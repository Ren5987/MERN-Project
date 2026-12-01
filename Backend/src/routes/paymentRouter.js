// const { processPayment, sendStripeKey } = require('../controller/paymentcontroller')

// const router = require('express').Router()

// router.post('/processpayment', processPayment)
// router.get('/getstripekey', sendStripeKey)

// module.exports = router

const express = require('express');
const router = express.Router();
const { processPayment, sendStripeKey } = require('../controller/paymentcontroller');

// Process payment
router.post('/processpayment', processPayment);

// Get Stripe key
router.get('/getstripekey', sendStripeKey);

// Test route
router.get('/test', (req, res) => {
    res.json({ message: 'Payment route is working!' });
});

module.exports = router;
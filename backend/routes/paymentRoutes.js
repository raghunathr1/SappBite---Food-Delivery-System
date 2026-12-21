const express = require('express');
const router = express.Router();

const {
    createCheckoutSession
} = require('../controllers/paymentController');

const { protect } = require('../middleware/authMiddleware');

// Create Stripe Checkout Session
router.post('/:orderId/checkout', protect, createCheckoutSession);

module.exports = router;

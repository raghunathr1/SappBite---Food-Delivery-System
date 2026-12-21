const express = require('express');
const router = express.Router();

const {placeOrder, getMyOrders, getSingleOrder, getAllOrders, updateOrderStatus} = require('../controllers/orderController');

const {protect, adminOnly} = require('../middleware/authMiddleware');

// Place New Order
router.post('/', protect, placeOrder);

// Get My Orders
router.get('/my-orders', protect, getMyOrders);

// Get Single Customer Order
router.get('/my-orders/:orderId', protect, getSingleOrder);


// Admin Routes

// Get All Orders
router.get('/admin/all', protect, adminOnly, getAllOrders);

// Update Order Status
router.patch('/admin/:orderId/status', protect, adminOnly, updateOrderStatus);

module.exports = router;

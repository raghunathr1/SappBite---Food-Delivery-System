const express = require('express');
const mongoose = require('mongoose')
const router = express.Router()

const {addToCart, getCart, updateCartQuantity, removeFromCart} = require('../controllers/cartController')
const {protect} = require('../middleware/authMiddleware')

// Add Food to Cart
router.post('/add', protect, addToCart);

// Get Customer Cart
router.get('/', protect, getCart);

// Update Cart Quantity
router.patch('/update/:foodId', protect, updateCartQuantity);

// Remove Food from Cart
router.delete('/remove/:foodId', protect, removeFromCart);

module.exports = router;
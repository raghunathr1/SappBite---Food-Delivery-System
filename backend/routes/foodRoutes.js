const express = require('express');
const router = express.Router();

const {
    addFood,
    getFood,
    getSingleFood,
    updateFood,
    deleteFood
} = require('../controllers/foodController');

const {
    protect,
    adminOnly
} = require('../middleware/authMiddleware');

// Get All Foods
router.get('/', getFood);

// Get Single Food
router.get('/:id', getSingleFood);

// Add Food (Admin Only)
router.post('/', protect, adminOnly, addFood);

// Update Food (Admin Only)
router.patch('/:id', protect, adminOnly, updateFood);

// Delete Food (Admin Only)
router.delete('/:id', protect, adminOnly, deleteFood);

module.exports = router;

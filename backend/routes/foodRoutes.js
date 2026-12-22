const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');

const {uploadFoodImage} = require('../controllers/uploadController');
const {addFood, getFood, getSingleFood, updateFood, deleteFood} = require('../controllers/foodController');

const {protect, adminOnly} = require('../middleware/authMiddleware');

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

// Upload Food Image (Admin Only)
router.post(
    '/upload-image',
    protect,
    adminOnly,
    upload.single('image'),
    uploadFoodImage
);

module.exports = router;

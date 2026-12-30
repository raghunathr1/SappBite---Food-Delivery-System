
const mongoose = require('mongoose');
const Cart = require('../models/Cart');
const Food = require('../models/Food');

// Add Food to Cart
const addToCart = async (req, res) => {
    try {
        const { foodId, quantity = 1 } = req.body;

        // Validate Food ID
        if (!mongoose.Types.ObjectId.isValid(foodId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid Food ID'
            });
        }

        // Validate Quantity
        const itemQuantity = Number(quantity);

        if (!Number.isInteger(itemQuantity) || itemQuantity < 1) {
            return res.status(400).json({
                success: false,
                message: 'Quantity must be at least 1'
            });
        }

        // Find Food
        const food = await Food.findById(foodId);

        if (!food) {
            return res.status(404).json({
                success: false,
                message: 'Food Not Found'
            });
        }

        if (!food.isAvailable) {
            return res.status(400).json({
                success: false,
                message: 'Food is currently unavailable'
            });
        }

        // Find Customer Cart
        let cart = await Cart.findOne({
            user: req.user._id
        });

        if (!cart) {
            cart = await Cart.create({
                user: req.user._id,
                items: [{
                    food: food._id,
                    quantity: itemQuantity
                }]
            });
        } else {

            // Check if Food Already Exists
            const existingItem = cart.items.find(
                item => item.food.toString() === food._id.toString()
            );

            if (existingItem) {
                existingItem.quantity += itemQuantity;
            } else {
                cart.items.push({
                    food: food._id,
                    quantity: itemQuantity
                });
            }

            await cart.save();
        }

        await cart.populate('items.food');

        res.status(200).json({
            success: true,
            message: 'Food Added to Cart Successfully',
            cart
        });

    } catch (error) {
        console.error('Add To Cart Error:', error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Customer Cart
const getCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({
            user: req.user._id
        }).populate('items.food');

        // Create Empty Cart if Not Found
        if (!cart) {
            cart = await Cart.create({
                user: req.user._id,
                items: []
            });
        }

        res.status(200).json({
            success: true,
            message: 'Cart Fetched Successfully',
            cart
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Cart Quantity
const updateCartQuantity = async (req, res) => {
    try {
        const { foodId } = req.params;
        const { quantity } = req.body;

        // Validate Food ID
        if (!mongoose.Types.ObjectId.isValid(foodId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid Food ID'
            });
        }

        // Validate Quantity
        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                success: false,
                message: 'Quantity must be at least 1'
            });
        }

        // Find Customer Cart
        const cart = await Cart.findOne({
            user: req.user._id
        });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: 'Cart Not Found'
            });
        }

        // Find Food Item in Cart
        const cartItem = cart.items.find(
            item => item.food.toString() === foodId
        );

        if (!cartItem) {
            return res.status(404).json({
                success: false,
                message: 'Food Not Found in Cart'
            });
        }

        // Update Quantity
        cartItem.quantity = quantity;

        await cart.save();
        await cart.populate('items.food');

        res.status(200).json({
            success: true,
            message: 'Cart Quantity Updated Successfully',
            cart
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Remove Food from Cart
const removeFromCart = async (req, res) => {
    try {
        const { foodId } = req.params;

        // Validate Food ID
        if (!mongoose.Types.ObjectId.isValid(foodId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid Food ID'
            });
        }

        // Find Customer Cart
        const cart = await Cart.findOne({
            user: req.user._id
        });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: 'Cart Not Found'
            });
        }

        // Check Food Item
        const itemExists = cart.items.some(
            item => item.food.toString() === foodId
        );

        if (!itemExists) {
            return res.status(404).json({
                success: false,
                message: 'Food Not Found in Cart'
            });
        }

        // Remove Food Item
        cart.items = cart.items.filter(
            item => item.food.toString() !== foodId
        );

        await cart.save();
        await cart.populate('items.food');

        res.status(200).json({
            success: true,
            message: 'Food Removed from Cart Successfully',
            cart
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addToCart,
    getCart,
    updateCartQuantity,
    removeFromCart
};

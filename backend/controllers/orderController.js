const Cart = require('../models/Cart');
const Order = require('../models/Order');
const mongoose = require('mongoose');


// Place New Order
const placeOrder = async (req, res) => {
    try {
        // Find Customer Cart
        const cart = await Cart.findOne({
            user: req.user._id
        }).populate('items.food');

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Your Cart is Empty'
            });
        }

        // Check Food Availability
        const unavailableFood = cart.items.find(
            item => !item.food || !item.food.isAvailable
        );

        if (unavailableFood) {
            return res.status(400).json({
                success: false,
                message: 'One or more food items are unavailable'
            });
        }

        // Delivery Details
        const deliveryAddress = String(
            req.body.deliveryAddress || req.user.address || ''
        ).trim();

        const phone = String(
            req.body.phone || req.user.phone || ''
        ).trim();

        if (!deliveryAddress || !phone) {
            return res.status(400).json({
                success: false,
                message: 'Delivery address and phone are required'
            });
        }

        // Prepare Order Items
        const orderItems = cart.items.map(item => ({
            food: item.food._id,
            name: item.food.name,
            price: item.food.price,
            quantity: item.quantity
        }));

        // Calculate Total
        const subtotal = orderItems.reduce(
            (total, item) => total + (item.price * item.quantity),
            0
        );

        const deliveryFee = 0;
        const totalAmount = subtotal + deliveryFee;

        // Create Order
        const order = await Order.create({
            user: req.user._id,
            items: orderItems,
            deliveryAddress,
            phone,
            subtotal,
            deliveryFee,
            totalAmount
        });

        // Clear Customer Cart
        cart.items = [];
        await cart.save();

        res.status(201).json({
            success: true,
            message: 'Order Placed Successfully',
            order
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get Customer Orders
const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user._id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: 'My Orders Fetched Successfully',
            count: orders.length,
            orders
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

 // Get Single Customer Order
const getSingleOrder = async (req, res) => {
    try {
        const { orderId } = req.params;

        // Validate Order ID
        if (!mongoose.Types.ObjectId.isValid(orderId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid Order ID'
            });
        }

        // Find Order Belonging to Logged-in Customer
        const order = await Order.findOne({
            _id: orderId,
            user: req.user._id
        });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order Not Found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Order Fetched Successfully',
            order
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get All Orders (Admin)
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate('user', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: 'All Orders Fetched Successfully',
            count: orders.length,
            orders
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const updateOrderStatus = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { orderStatus } = req.body;

        // Validate Order ID
        if (!mongoose.Types.ObjectId.isValid(orderId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid Order ID'
            });
        }

        // Validate Order Status
        const allowedStatuses = [
            'pending',
            'confirmed',
            'preparing',
            'out_for_delivery',
            'delivered',
            'cancelled'
        ];

        if (!allowedStatuses.includes(orderStatus)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid Order Status'
            });
        }

        // Update Order Status
        const order = await Order.findByIdAndUpdate(
            orderId,
            { $set: { orderStatus } },
            { new: true, runValidators: true }
        );

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order Not Found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Order Status Updated Successfully',
            order
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {placeOrder, getMyOrders, getSingleOrder, getAllOrders, updateOrderStatus};

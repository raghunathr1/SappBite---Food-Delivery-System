const mongoose = require('mongoose');
const Stripe = require('stripe');
const Order = require('../models/Order');

// Create Stripe Checkout Session
const createCheckoutSession = async (req, res) => {
    try {
        const { orderId } = req.params;

        // Validate Order ID
        if (!mongoose.Types.ObjectId.isValid(orderId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid Order ID'
            });
        }

        // Check Stripe Test Key
        const secretKey = process.env.STRIPE_SECRET_KEY;

        if (!secretKey || !secretKey.startsWith('sk_test_')) {
            return res.status(503).json({
                success: false,
                message: 'Stripe test mode is not configured'
            });
        }

        const frontendURL = process.env.FRONTEND_URL;

        if (!frontendURL) {
            return res.status(500).json({
                success: false,
                message: 'Frontend URL is not configured'
            });
        }

        const stripe = new Stripe(secretKey);

        // Find Customer Order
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

        if (order.paymentStatus === 'paid') {
            return res.status(400).json({
                success: false,
                message: 'Order Already Paid'
            });
        }

        if (order.orderStatus === 'cancelled') {
            return res.status(400).json({
                success: false,
                message: 'Cannot Pay for Cancelled Order'
            });
        }

        if (order.totalAmount <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid Order Amount'
            });
        }

        // Prepare Stripe Line Items
        const lineItems = order.items.map(item => ({
            price_data: {
                currency: 'inr',
                product_data: {
                    name: item.name
                },
                unit_amount: Math.round(item.price * 100)
            },
            quantity: item.quantity
        }));

        // Add Delivery Fee if Applicable
        if (order.deliveryFee > 0) {
            lineItems.push({
                price_data: {
                    currency: 'inr',
                    product_data: {
                        name: 'Delivery Fee'
                    },
                    unit_amount: Math.round(
                        order.deliveryFee * 100
                    )
                },
                quantity: 1
            });
        }

        // Create Checkout Session
        const session = await stripe.checkout.sessions.create({
            mode: 'payment',

            line_items: lineItems,

            customer_email: req.user.email,

            success_url:
                `${frontendURL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,

            cancel_url:
                `${frontendURL}/payment/cancel?orderId=${order._id}`,

            metadata: {
                orderId: order._id.toString(),
                userId: req.user._id.toString()
            }
        });

        // Save Stripe Session ID
        order.stripeSessionId = session.id;
        await order.save();

        res.status(200).json({
            success: true,
            message: 'Checkout Session Created Successfully',
            checkoutUrl: session.url,
            sessionId: session.id
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Stripe Payment Webhook
const paymentWebhook = async (req, res) => {
    try {
        const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

        const signature = req.headers['stripe-signature'];

        // Verify Stripe Webhook Signature
        const event = stripe.webhooks.constructEvent(
            req.body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET
        );

        // Handle Successful Payment
        if (
            event.type === 'checkout.session.completed' ||
            event.type === 'checkout.session.async_payment_succeeded'
        ) {
            const session = event.data.object;

            if (session.payment_status === 'paid') {
                const orderId = session.metadata.orderId;

                const order = await Order.findOne({
                    _id: orderId,
                    stripeSessionId: session.id
                });

                if (!order) {
                    return res.status(404).json({
                        success: false,
                        message: 'Order Not Found'
                    });
                }

                // Update Payment Status
                if (order.paymentStatus !== 'paid') {
                    order.paymentStatus = 'paid';
                    await order.save();
                }
            }
        }

        // Handle Failed Async Payment
        if (event.type === 'checkout.session.async_payment_failed') {
            const session = event.data.object;

            const order = await Order.findOne({
                _id: session.metadata.orderId,
                stripeSessionId: session.id
            });

            if (order && order.paymentStatus !== 'paid') {
                order.paymentStatus = 'failed';
                await order.save();
            }
        }

        res.status(200).json({
            success: true,
            received: true
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {createCheckoutSession, paymentWebhook};

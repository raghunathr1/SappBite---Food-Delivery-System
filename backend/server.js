const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const connectDB = require('./config/db');
const { paymentWebhook } = require('./controllers/paymentController');

const authRoutes = require('./routes/authRoutes');
const foodRoutes = require('./routes/foodRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const paymentRoutes = require('./routes/paymentRoutes');

const app = express();

// Middleware
app.use(cors());

// Stripe Webhook - Must be before express.json()
app.post(
    '/api/payments/webhook',
    express.raw({ type: 'application/json' }),
    paymentWebhook
);

// Other Middleware

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Serve Uploaded Images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
// Server Running
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Running Successfully'
    });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/foods', foodRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);

// Start Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running successfully on ${PORT}`);
    });
};

startServer();

import { useCallback, useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { FiPackage, FiRefreshCw } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

import '../styles/MyOrders.css';

const formatPrice = (amount) => {
    return `₹${Number(amount || 0).toFixed(2)}`;
};

const formatStatus = (status) => {
    return String(status || 'pending')
        .replace(/_/g, ' ')
        .replace(/\b\w/g, letter => letter.toUpperCase());
};

const formatDate = (date) => {
    if (!date) return 'Date unavailable';

    return new Date(date).toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

function MyOrders() {

    const { token, isAuthenticated, authLoading } = useAuth();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch Customer Orders
    const fetchOrders = useCallback(async () => {

        if (!token) return;

        try {
            setLoading(true);
            setError('');

            const response = await api.get('/orders/my-orders', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setOrders(
                Array.isArray(response.data.orders)
                    ? response.data.orders
                    : []
            );

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to fetch your orders'
            );

        } finally {
            setLoading(false);
        }

    }, [token]);

    // Fetch Orders After Login
    useEffect(() => {

        if (authLoading) return;

        if (!isAuthenticated || !token) {
            setOrders([]);
            setLoading(false);
            return;
        }

        fetchOrders();

    }, [authLoading, isAuthenticated, token, fetchOrders]);

    if (authLoading) {
        return (
            <div className="my-orders-message">
                Loading...
            </div>
        );
    }

    if (!isAuthenticated || !token) {
        return <Navigate to="/login" replace />;
    }

    if (loading) {
        return (
            <div className="my-orders-message">
                Loading your orders...
            </div>
        );
    }

    return (
        <div className="my-orders-container">

            <div className="my-orders-header">

                <div>
                    <span className="my-orders-subtitle">
                        YOUR ORDER HISTORY
                    </span>

                    <h1>My Orders</h1>

                    <p>
                        Track and manage your food orders.
                    </p>
                </div>

                <button
                    className="my-orders-refresh-btn"
                    onClick={fetchOrders}
                    disabled={loading}
                >
                    <FiRefreshCw />
                    Refresh
                </button>

            </div>

            {error && (
                <div className="my-orders-error">
                    <p>{error}</p>

                    <button onClick={fetchOrders}>
                        Try Again
                    </button>
                </div>
            )}

            {!error && orders.length === 0 && (
                <div className="my-orders-empty">

                    <FiPackage />

                    <h2>No Orders Yet</h2>

                    <p>
                        You haven't placed any orders yet.
                        Explore our menu and order your favourite food.
                    </p>

                    <Link
                        to="/menu"
                        className="my-orders-menu-btn"
                    >
                        Explore Menu
                    </Link>

                </div>
            )}

            {!error && orders.length > 0 && (
                <div className="my-orders-list">

                    {orders.map(order => (

                        <div
                            className="my-order-card"
                            key={order._id}
                        >

                            <div className="my-order-top">

                                <div>
                                    <span className="my-order-label">
                                        ORDER ID
                                    </span>

                                    <h3>
                                        #{order._id.slice(-8).toUpperCase()}
                                    </h3>

                                    <p>
                                        {formatDate(order.createdAt)}
                                    </p>
                                </div>

                                <span
                                    className={`order-status status-${order.orderStatus}`}
                                >
                                    {formatStatus(order.orderStatus)}
                                </span>

                            </div>

                            <div className="my-order-items">

                                {order.items?.map((item, index) => (

                                    <div
                                        className="my-order-item"
                                        key={item._id || `${order._id}-${index}`}
                                    >

                                        <div>
                                            <h4>{item.name}</h4>

                                            <p>
                                                {item.quantity} × {formatPrice(item.price)}
                                            </p>
                                        </div>

                                        <strong>
                                            {formatPrice(
                                                Number(item.price) *
                                                Number(item.quantity)
                                            )}
                                        </strong>

                                    </div>

                                ))}

                            </div>

                            <div className="my-order-delivery">

                                <span>Delivery Address</span>

                                <p>{order.deliveryAddress}</p>

                                <p>Phone: {order.phone}</p>

                            </div>

                            <div className="my-order-bottom">

                                <div>
                                    <span>Payment Status</span>

                                    <span
                                        className={`payment-status payment-${order.paymentStatus}`}
                                    >
                                        {formatStatus(order.paymentStatus)}
                                    </span>
                                </div>

                                <div className="my-order-total">

                                    <span>Total Amount</span>

                                    <strong>
                                        {formatPrice(order.totalAmount)}
                                    </strong>

                                </div>

                            </div>

                            <Link
                                to={`/my-orders/${order._id}`}
                                className="view-order-details-btn"
                            >
                                View Order Details
                            </Link>

                        </div>

                    ))}

                </div>
            )}

        </div>
    );
}

export default MyOrders;

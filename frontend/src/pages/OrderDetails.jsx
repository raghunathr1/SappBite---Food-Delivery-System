import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { FiArrowLeft, FiMapPin, FiPackage } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

import '../styles/OrderDetails.css';

const formatPrice = (amount) => {
    return `₹${Number(amount || 0).toFixed(2)}`;
};

const formatStatus = (status) => {
    return String(status || 'pending')
        .replace(/_/g, ' ')
        .replace(/\b\w/g, letter => letter.toUpperCase());
};

function OrderDetails() {
    const { orderId } = useParams();
    const { token, isAuthenticated, authLoading } = useAuth();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (authLoading) return;

        if (!isAuthenticated || !token) {
            setLoading(false);
            return;
        }

        const fetchOrder = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await api.get(
                    `/orders/my-orders/${orderId}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setOrder(response.data.order);

            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    'Unable to fetch order details'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();

    }, [orderId, token, isAuthenticated, authLoading]);

    if (authLoading) {
        return <div className="order-details-message">Loading...</div>;
    }

    if (!isAuthenticated || !token) {
        return <Navigate to="/login" replace />;
    }

    if (loading) {
        return (
            <div className="order-details-message">
                Loading order details...
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="order-details-message">
                <h2>Order Details Not Available</h2>
                <p>{error || 'Order not found'}</p>

                <Link to="/my-orders" className="order-back-btn">
                    Back to My Orders
                </Link>
            </div>
        );
    }

    return (
        <div className="order-details-container">

            <Link to="/my-orders" className="order-details-back">
                <FiArrowLeft />
                Back to My Orders
            </Link>

            <div className="order-details-header">
                <div>
                    <span>ORDER DETAILS</span>
                    <h1>#{order._id.slice(-8).toUpperCase()}</h1>
                    <p>
                        {new Date(order.createdAt).toLocaleString('en-IN')}
                    </p>
                </div>

                <FiPackage className="order-details-icon" />
            </div>

            <div className="order-details-grid">

                <section className="order-details-card">
                    <h2>Ordered Items</h2>

                    {order.items?.map((item, index) => (
                        <div
                            className="order-details-item"
                            key={item._id || index}
                        >
                            <div>
                                <h3>{item.name}</h3>
                                <p>
                                    {item.quantity} × {formatPrice(item.price)}
                                </p>
                            </div>

                            <strong>
                                {formatPrice(
                                    Number(item.price) * Number(item.quantity)
                                )}
                            </strong>
                        </div>
                    ))}
                </section>

                <section className="order-details-card">
                    <h2>Order Information</h2>

                    <div className="order-info-row">
                        <span>Order Status</span>
                        <strong className={`details-status status-${order.orderStatus}`}>
                            {formatStatus(order.orderStatus)}
                        </strong>
                    </div>

                    <div className="order-info-row">
                        <span>Payment Status</span>
                        <strong className={`details-status payment-${order.paymentStatus}`}>
                            {formatStatus(order.paymentStatus)}
                        </strong>
                    </div>

                    <div className="order-info-row">
                        <span>Order Date</span>
                        <strong>
                            {new Date(order.createdAt).toLocaleDateString('en-IN')}
                        </strong>
                    </div>
                </section>

                <section className="order-details-card">
                    <h2>
                        <FiMapPin />
                        Delivery Information
                    </h2>

                    <div className="order-delivery-info">
                        <span>Delivery Address</span>
                        <p>{order.deliveryAddress}</p>
                    </div>

                    <div className="order-delivery-info">
                        <span>Phone Number</span>
                        <p>{order.phone}</p>
                    </div>
                </section>

                <section className="order-details-card">
                    <h2>Payment Summary</h2>

                    <div className="order-info-row">
                        <span>Subtotal</span>
                        <strong>{formatPrice(order.subtotal)}</strong>
                    </div>

                    <div className="order-info-row">
                        <span>Delivery Fee</span>
                        <strong>
                            {Number(order.deliveryFee) === 0
                                ? 'Free'
                                : formatPrice(order.deliveryFee)
                            }
                        </strong>
                    </div>

                    <div className="order-info-row order-details-grand-total">
                        <span>Total Amount</span>
                        <strong>{formatPrice(order.totalAmount)}</strong>
                    </div>
                </section>

            </div>

        </div>
    );
}

export default OrderDetails;

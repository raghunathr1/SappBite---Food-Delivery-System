
import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { FiArrowLeft, FiMapPin, FiPhone, FiLock } from 'react-icons/fi';

import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import api from '../services/api';

import '../styles/Checkout.css';

const formatPrice = (amount) => {
    return `₹${Number(amount || 0).toFixed(2)}`;
};

function Checkout() {
    const { token, isAuthenticated, authLoading } = useAuth();

    const {
        items,
        cartTotal,
        loading: cartLoading,
        fetchCart
    } = useCart();

    const [deliveryAddress, setDeliveryAddress] = useState('');
    const [phone, setPhone] = useState('');

    const [createdOrder, setCreatedOrder] = useState(null);
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState('');

    const displayItems = createdOrder?.items || items;

    const subtotal = Number(
        createdOrder?.subtotal ?? cartTotal
    );

    const deliveryFee = Number(
        createdOrder?.deliveryFee ?? 0
    );

    const totalAmount = Number(
        createdOrder?.totalAmount ?? subtotal + deliveryFee
    );

    const startPayment = async (orderId) => {
        const response = await api.post(
            `/payments/${orderId}/checkout`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const checkoutUrl = response.data?.checkoutUrl;

        if (!checkoutUrl) {
            throw new Error('Stripe checkout URL was not received');
        }

        window.location.assign(checkoutUrl);
    };

    const handlePlaceOrder = async (event) => {
        event.preventDefault();

        if (processing) return;

        setError('');
        setProcessing(true);

        try {
            let order = createdOrder;

            if (!order) {
                const orderResponse = await api.post(
                    '/orders',
                    {
                        deliveryAddress,
                        phone
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                order = orderResponse.data?.order;

                if (!order?._id) {
                    throw new Error('Order could not be created');
                }

                setCreatedOrder(order);

                await fetchCart();
            }

            await startPayment(order._id);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                error.message ||
                'Unable to process your order'
            );
        } finally {
            setProcessing(false);
        }
    };

    if (authLoading) {
        return <div className="checkout-loading">Loading...</div>;
    }

    if (!isAuthenticated || !token) {
        return <Navigate to="/login" replace />;
    }

    if (cartLoading && !createdOrder) {
        return <div className="checkout-loading">Loading your cart...</div>;
    }

    if (!displayItems.length) {
        return (
            <div className="checkout-empty">
                <h2>Your cart is empty</h2>
                <p>Add some delicious food before checkout.</p>
                <Link to="/menu" className="checkout-back-btn">
                    Explore Menu
                </Link>
            </div>
        );
    }

    return (
        <div className="checkout-container">

            <div className="checkout-header">
                <Link to="/cart" className="checkout-back-link">
                    <FiArrowLeft />
                    Back to Cart
                </Link>

                <h1>Checkout</h1>
                <p>Complete your delivery details to place your order.</p>
            </div>

            {createdOrder && (
                <div className="checkout-notice">
                    Your order has been created. Complete the payment below.
                    If payment setup fails, use the Retry Payment button.
                </div>
            )}

            {error && (
                <div className="checkout-error">
                    {error}
                </div>
            )}

            <div className="checkout-layout">

                <form
                    className="checkout-form"
                    onSubmit={handlePlaceOrder}
                >
                    <div className="checkout-section">

                        <h2>
                            <FiMapPin />
                            Delivery Details
                        </h2>

                        <label htmlFor="deliveryAddress">
                            Delivery Address
                        </label>

                        <textarea
                            id="deliveryAddress"
                            value={deliveryAddress}
                            onChange={(event) =>
                                setDeliveryAddress(event.target.value)
                            }
                            placeholder="Enter your complete delivery address"
                            rows="4"
                            required
                            disabled={Boolean(createdOrder)}
                        />

                        <label htmlFor="phone">
                            Phone Number
                        </label>

                        <div className="checkout-phone-input">
                            <FiPhone />

                            <input
                                id="phone"
                                type="tel"
                                value={phone}
                                onChange={(event) =>
                                    setPhone(event.target.value)
                                }
                                placeholder="Enter your phone number"
                                minLength="10"
                                maxLength="15"
                                required
                                disabled={Boolean(createdOrder)}
                            />
                        </div>

                    </div>

                    <button
                        type="submit"
                        className="checkout-submit-btn"
                        disabled={processing}
                    >
                        {processing
                            ? 'Processing...'
                            : createdOrder
                                ? 'Retry Payment'
                                : 'Place Order & Pay'
                        }
                    </button>

                    <p className="checkout-secure-note">
                        <FiLock />
                        Secure checkout through Stripe test mode
                    </p>

                </form>

                <div className="checkout-summary">

                    <h2>Order Summary</h2>

                    <div className="checkout-items">

                        {displayItems.map((item, index) => {
                            const name =
                                item.name ||
                                item.food?.name ||
                                'Food Item';

                            const price = Number(
                                item.price ?? item.food?.price ?? 0
                            );

                            const quantity = Number(item.quantity || 0);

                            return (
                                <div
                                    className="checkout-item"
                                    key={item.food?._id || item.food || index}
                                >
                                    <div>
                                        <h3>{name}</h3>
                                        <p>Qty: {quantity}</p>
                                    </div>

                                    <span>
                                        {formatPrice(price * quantity)}
                                    </span>
                                </div>
                            );
                        })}

                    </div>

                    <div className="checkout-total-row">
                        <span>Subtotal</span>
                        <span>{formatPrice(subtotal)}</span>
                    </div>

                    <div className="checkout-total-row">
                        <span>Delivery Fee</span>
                        <span>
                            {deliveryFee === 0
                                ? 'Free'
                                : formatPrice(deliveryFee)
                            }
                        </span>
                    </div>

                    <div className="checkout-grand-total">
                        <span>Total Amount</span>
                        <strong>{formatPrice(totalAmount)}</strong>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Checkout;

import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';

import {FiPlus, FiMinus, FiTrash2, FiShoppingBag} from 'react-icons/fi';

import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

import '../styles/Cart.css';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

function Cart() {

    const {items, loading, error, cartCount, cartTotal, updateQuantity, removeFromCart, fetchCart} = useCart();
    const { isAuthenticated, authLoading } = useAuth();

    const [busyId, setBusyId] = useState(null);
    const [actionError, setActionError] = useState('');

    // Get Food Details
    const getFood = (item) => {
        return item.food && typeof item.food === 'object'
            ? item.food
            : {};
    };

    // Get Food ID
    const getFoodId = (item) => {
        const food = getFood(item);

        return food._id || item.food || item.foodId;
    };

    // Get Food Image URL
    const getImageUrl = (img) => {

        if (!img) return '';

        if (img.startsWith('http')) {
            return img;
        }

        return `${BACKEND_URL}${img}`;
    };

    // Update Quantity
    const handleQuantity = async (foodId, quantity) => {

        try {
            setBusyId(foodId);
            setActionError('');

            await updateQuantity(foodId, quantity);

        } catch (error) {
            setActionError(error.message);

        } finally {
            setBusyId(null);
        }
    };

    // Remove Food
    const handleRemove = async (foodId) => {

        try {
            setBusyId(foodId);
            setActionError('');

            await removeFromCart(foodId);

        } catch (error) {
            setActionError(error.message);

        } finally {
            setBusyId(null);
        }
    };

    if (authLoading) {
        return (
            <div className="cart-message">
                Loading...
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return (

        <main className="cart-page">

            <div className="cart-container">

                <div className="cart-heading">

                    <span>YOUR SHOPPING BAG</span>

                    <h1>My Cart</h1>

                    <p>
                        Review your selected food items before checkout.
                    </p>

                </div>


                {loading && (
                    <div className="cart-message">
                        Loading your cart...
                    </div>
                )}


                {!loading && error && (
                    <div className="cart-error">
                        <p>{error}</p>

                        <button onClick={fetchCart}>
                            Try Again
                        </button>
                    </div>
                )}


                {!loading && !error && items.length === 0 && (

                    <div className="empty-cart">

                        <FiShoppingBag />

                        <h2>Your Cart is Empty</h2>

                        <p>
                            You haven't added any food items yet.
                            Explore our menu and choose your favourites.
                        </p>

                        <Link to="/menu" className="cart-shop-btn">
                            Explore Menu
                        </Link>

                    </div>

                )}


                {!loading && !error && items.length > 0 && (

                    <div className="cart-layout">

                        <section className="cart-items-section">

                            <div className="cart-items-header">
                                <h2>Selected Items</h2>

                                <span>
                                    {cartCount} Items
                                </span>
                            </div>


                            {actionError && (
                                <div className="cart-error">
                                    {actionError}
                                </div>
                            )}


                            <div className="cart-items-list">

                                {items.map((item, index) => {

                                    const food = getFood(item);
                                    const foodId = getFoodId(item);
                                    const quantity = Number(item.quantity || 1);
                                    const price = Number(
                                        item.price ?? food.price ?? 0
                                    );

                                    const image = food.img || item.img || '';

                                    return (

                                        <article
                                            className="cart-item"
                                            key={foodId || index}
                                        >

                                            <div className="cart-item-image">

                                                {image ? (

                                                    <img
                                                        src={getImageUrl(image)}
                                                        alt={food.name || item.name || 'Food'}
                                                        onError={(e) => {
                                                            e.currentTarget.style.display = 'none';
                                                            e.currentTarget.nextElementSibling.style.display = 'flex';
                                                        }}
                                                    />

                                                ) : null}

                                                <div
                                                    className="cart-image-fallback"
                                                    style={{
                                                        display: image ? 'none' : 'flex'
                                                    }}
                                                >
                                                    No Image
                                                </div>

                                            </div>


                                            <div className="cart-item-details">

                                                <span className="cart-item-category">
                                                    {food.category || item.category || 'Food'}
                                                </span>

                                                <h3>
                                                    {food.name || item.name || 'Food Item'}
                                                </h3>

                                                <p>
                                                    ₹{price.toLocaleString('en-IN')} each
                                                </p>


                                                <div className="cart-quantity">

                                                    <button
                                                        type="button"
                                                        disabled={quantity <= 1 || busyId === foodId}
                                                        onClick={() => handleQuantity(foodId, quantity - 1)}
                                                        aria-label="Decrease quantity"
                                                    >
                                                        <FiMinus />
                                                    </button>

                                                    <span>{quantity}</span>

                                                    <button
                                                        type="button"
                                                        disabled={busyId === foodId}
                                                        onClick={() => handleQuantity(foodId, quantity + 1)}
                                                        aria-label="Increase quantity"
                                                    >
                                                        <FiPlus />
                                                    </button>

                                                </div>

                                            </div>


                                            <div className="cart-item-actions">

                                                <strong>
                                                    ₹{(price * quantity).toLocaleString('en-IN')}
                                                </strong>

                                                <button
                                                    type="button"
                                                    className="cart-remove"
                                                    disabled={busyId === foodId}
                                                    onClick={() => handleRemove(foodId)}
                                                >
                                                    <FiTrash2 />
                                                    Remove
                                                </button>

                                            </div>

                                        </article>

                                    );

                                })}

                            </div>


                            <Link to="/menu" className="continue-shopping">
                                Continue Shopping
                            </Link>

                        </section>


                        <aside className="cart-summary">

                            <h2>Order Summary</h2>

                            <div className="summary-row">
                                <span>Total Items</span>
                                <strong>{cartCount}</strong>
                            </div>

                            <div className="summary-row">
                                <span>Subtotal</span>
                                <strong>
                                    ₹{cartTotal.toLocaleString('en-IN')}
                                </strong>
                            </div>

                            <div className="summary-row">
                                <span>Delivery Fee</span>
                                <span>Calculated at checkout</span>
                            </div>

                            <div className="summary-total">

                                <span>Subtotal Amount</span>

                                <strong>
                                    ₹{cartTotal.toLocaleString('en-IN')}
                                </strong>

                            </div>

                            <Link
                                to="/checkout"
                                className="checkout-btn"
                            >
                                Proceed to Checkout
                            </Link>

                            <p className="cart-summary-note">
                                Final delivery charges will be shown at checkout.
                            </p>

                        </aside>

                    </div>

                )}

            </div>

        </main>

    );
}

export default Cart;

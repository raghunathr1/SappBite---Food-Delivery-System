import {createContext, useContext, useEffect, useCallback, useState} from 'react';

import { useAuth } from './AuthContext';
import api from '../services/api';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {

    const { token, isAuthenticated, authLoading } = useAuth();

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Fetch Customer Cart
    const fetchCart = useCallback(async () => {

        if (!token) {
            setItems([]);
            return;
        }

        try {
            setLoading(true);
            setError('');

            const response = await api.get('/cart', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const cartData = response.data.cart;

            const cartItems = Array.isArray(cartData)
                ? cartData
                : cartData?.items || response.data.items || [];

            setItems(cartItems);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                'Unable to fetch cart'
            );

        } finally {
            setLoading(false);
        }

    }, [token]);


    // Fetch Cart After Login
    useEffect(() => {

        if (authLoading) return;

        if (!isAuthenticated) {
            setItems([]);
            setLoading(false);
            return;
        }

        fetchCart();

    }, [authLoading, isAuthenticated, fetchCart]);


    // Add Food To Cart
    const addToCart = async (foodId, quantity = 1) => {

        try {

            if (!token) {
                throw new Error('Please login to add food to cart');
            }

            const response = await api.post(
                '/cart/add',
                { foodId, quantity },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            await fetchCart();

            return response.data;

        } catch (error) {

            throw new Error(
                error.response?.data?.message ||
                error.message ||
                'Unable to add food to cart'
            );

        }
    };


    // Update Cart Quantity
    const updateQuantity = async (foodId, quantity) => {

        try {

            if (!token) {
                throw new Error('Please login first');
            }

            if (!Number.isInteger(quantity) || quantity < 1) {
                throw new Error('Quantity must be at least 1');
            }

            const response = await api.patch(
                `/cart/update/${foodId}`,
                { quantity },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            await fetchCart();

            return response.data;

        } catch (error) {

            throw new Error(
                error.response?.data?.message ||
                error.message ||
                'Unable to update quantity'
            );

        }
    };


    // Remove Food From Cart
    const removeFromCart = async (foodId) => {

        try {

            if (!token) {
                throw new Error('Please login first');
            }

            const response = await api.delete(
                `/cart/remove/${foodId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            await fetchCart();

            return response.data;

        } catch (error) {

            throw new Error(
                error.response?.data?.message ||
                error.message ||
                'Unable to remove food'
            );

        }
    };


    // Calculate Total Cart Quantity
    const cartCount = items.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );


    // Calculate Cart Subtotal
    const cartTotal = items.reduce((total, item) => {

        const food = item.food && typeof item.food === 'object'
            ? item.food
            : null;

        const price = Number(item.price ?? food?.price ?? 0);

        return total + (price * Number(item.quantity || 0));

    }, 0);


    const value = {
        items,
        loading,
        error,
        cartCount,
        cartTotal,
        fetchCart,
        addToCart,
        updateQuantity,
        removeFromCart
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );

};


// Custom Hook
export const useCart = () => useContext(CartContext);

import { useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

import '../styles/PaymentResult.css';

function PaymentCancel() {
    const [searchParams] = useSearchParams();

    const orderId = searchParams.get('orderId');

    const { token, isAuthenticated, authLoading } = useAuth();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleRetryPayment = async () => {
        if (!orderId || loading) return;

        try {
            setLoading(true);
            setError('');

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
                throw new Error('Checkout URL was not received');
            }

            window.location.assign(checkoutUrl);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                error.message ||
                'Unable to restart payment'
            );
        } finally {
            setLoading(false);
        }
    };

    if (authLoading) {
        return <div className="payment-result">Loading...</div>;
    }

    if (!isAuthenticated || !token) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="payment-result">

            <h1>Payment Not Completed</h1>

            <p>
                Your payment was not completed.
                Your existing order can still be used to retry payment.
            </p>

            {error && (
                <div className="payment-result-error">
                    {error}
                </div>
            )}

            {orderId ? (
                <button
                    className="payment-result-btn"
                    onClick={handleRetryPayment}
                    disabled={loading}
                >
                    {loading ? 'Redirecting...' : 'Retry Payment'}
                </button>
            ) : (
                <Link to="/menu" className="payment-result-btn">
                    Explore Menu
                </Link>
            )}

            <Link to="/my-orders" className="payment-secondary-link">
                View My Orders
            </Link>

        </div>
    );
}

export default PaymentCancel;

import { Link } from 'react-router-dom';
import { FiCheckCircle } from 'react-icons/fi';

import '../styles/PaymentResult.css';

function PaymentSuccess() {
    return (
        <div className="payment-result">
            <FiCheckCircle className="payment-success-icon" />

            <h1>Payment Submitted</h1>

            <p>
                Your payment response was received.
                The server will update your payment status after
                Stripe webhook confirmation.
            </p>

            <Link to="/my-orders" className="payment-result-btn">
                View My Orders
            </Link>
        </div>
    );
}

export default PaymentSuccess;

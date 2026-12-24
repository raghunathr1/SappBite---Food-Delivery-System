import { Link, Navigate } from 'react-router-dom';
import { FiUser, FiMail, FiPhone, FiMapPin, FiPackage } from 'react-icons/fi';

import { useAuth } from '../context/AuthContext';
import '../styles/Profile.css';

function Profile() {

    const { user, isAuthenticated, authLoading } = useAuth();

    if (authLoading) {
        return (
            <div className="profile-message">
                Loading profile...
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (!user) {
        return (
            <div className="profile-message">
                Unable to load profile information.
            </div>
        );
    }

    return (

        <main className="profile-page">

            <div className="profile-container">

                <div className="profile-heading">
                    <span>MY ACCOUNT</span>
                    <h1>My Profile</h1>
                    <p>Manage your personal information.</p>
                </div>

                <div className="profile-card">

                    <div className="profile-card-header">
                        <div className="profile-avatar">
                            <FiUser />
                        </div>

                        <div>
                            <h2>{user.name}</h2>
                            <span>Customer Account</span>
                        </div>
                    </div>

                    <div className="profile-details">

                        <div className="profile-detail-item">
                            <FiUser />
                            <div>
                                <span>Full Name</span>
                                <p>{user.name || 'Not available'}</p>
                            </div>
                        </div>

                        <div className="profile-detail-item">
                            <FiMail />
                            <div>
                                <span>Email Address</span>
                                <p>{user.email || 'Not available'}</p>
                            </div>
                        </div>

                        <div className="profile-detail-item">
                            <FiPhone />
                            <div>
                                <span>Phone Number</span>
                                <p>{user.phone || 'Not available'}</p>
                            </div>
                        </div>

                        <div className="profile-detail-item">
                            <FiMapPin />
                            <div>
                                <span>Delivery Address</span>
                                <p>{user.address || 'Not available'}</p>
                            </div>
                        </div>

                    </div>

                    <div className="profile-actions">

                        <Link to="/my-orders" className="profile-orders-btn">
                            <FiPackage />
                            My Orders
                        </Link>

                    </div>

                </div>

            </div>

        </main>
    );
}

export default Profile;

import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import '../styles/Register.css';

function Register() {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        password: '',
        confirmPassword: ''
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setError('');
            setSuccess('');

            if (formData.password !== formData.confirmPassword) {
                setError('Passwords do not match');
                return;
            }

            setLoading(true);

            const { confirmPassword, ...registerData } = formData;

            const response = await api.post(
                '/auth/register',
                registerData
            );

            if (response.data.success) {
                setSuccess(
                    response.data.message || 'Account created successfully'
                );

                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    address: '',
                    password: '',
                    confirmPassword: ''
                });
            }

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Registration failed. Please try again.'
            );

        } finally {
            setLoading(false);
        }
    };

    return (

        <main className="register-page">

            <div className="register-container">

                <div className="register-content">

                    <span className="register-label">
                        JOIN SAPPBITE
                    </span>

                    <h1>
                        Create your <span>Account.</span>
                    </h1>

                    <p className="register-description">
                        Sign up and discover delicious food
                        with SappBite.
                    </p>

                    {error && (
                        <div className="register-error">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="register-success">
                            {success}
                            <p>Your account is ready. You can now sign in.</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="register-form-group">

                            <label htmlFor="name">Full Name</label>

                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Enter your full name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="register-form-group">

                            <label htmlFor="email">Email Address</label>

                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="register-form-group">

                            <label htmlFor="phone">Phone Number</label>

                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                placeholder="Enter your phone number"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="register-form-group">

                            <label htmlFor="address">Delivery Address</label>

                            <textarea
                                id="address"
                                name="address"
                                placeholder="Enter your delivery address"
                                value={formData.address}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="register-form-group">

                            <label htmlFor="password">Password</label>

                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Create a password"
                                value={formData.password}
                                onChange={handleChange}
                                minLength={8}
                                required
                            />

                        </div>

                        <div className="register-form-group">

                            <label htmlFor="confirmPassword">
                                Confirm Password
                            </label>

                            <input
                                type="password"
                                id="confirmPassword"
                                name="confirmPassword"
                                placeholder="Confirm your password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                minLength={8}
                                required
                            />

                        </div>

                        <button
                            type="submit"
                            className="register-submit"
                            disabled={loading}
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>

                    </form>

                    <div className="register-login">
                        Already have an account?
                        <Link to="/login"> Sign In</Link>
                    </div>

                </div>

            </div>

        </main>

    );
}

export default Register;

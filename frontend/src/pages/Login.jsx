import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Login.css';

function Login() {

    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Handle Input Changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Handle Login
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError('');

            await login({
                email: formData.email.trim(),
                password: formData.password
            });

            navigate('/');

        } catch (error) {
            setError(
                error.response?.data?.message ||
                error.message ||
                'Login failed. Please try again.'
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="login-page">

            <div className="login-container">

                <div className="login-content">

                    <span className="login-label">
                        WELCOME BACK
                    </span>

                    <h1>
                        Sign in to <span>SappBite.</span>
                    </h1>

                    <p className="login-description">
                        Login to discover delicious food and
                        manage your orders.
                    </p>

                    {error && (
                        <div className="login-error">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="login-form-group">

                            <label htmlFor="email">
                                Email Address
                            </label>

                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                autoComplete="email"
                                required
                            />

                        </div>

                        <div className="login-form-group">

                            <label htmlFor="password">
                                Password
                            </label>

                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                autoComplete="current-password"
                                required
                            />

                        </div>

                        <button
                            type="submit"
                            className="login-submit"
                            disabled={loading}
                        >
                            {loading ? 'Signing In...' : 'Sign In'}
                        </button>

                    </form>

                    <div className="login-register">
                        Don't have an account?
                        <Link to="/register"> Create Account</Link>
                    </div>

                </div>

            </div>

        </main>
    );
}

export default Login;

import { useState, useEffect } from 'react';
import {
    FiArrowUpRight,
    FiClock,
    FiMapPin,
    FiShoppingCart
} from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import '../styles/Home.css';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

function Home() {
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { isAuthenticated } = useAuth();

    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [addingId, setAddingId] = useState('');
    const [cartMessage, setCartMessage] = useState('');
    const [cartError, setCartError] = useState('');

    // Fetch Foods from Backend
    useEffect(() => {
        const fetchFoods = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await api.get('/foods');

                if (response.data.success) {
                    setFoods(response.data.foods || []);
                } else {
                    setError('Unable to fetch food items');
                }
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    'Unable to connect to the server'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchFoods();
    }, []);

    // Get Complete Image URL
    const getImageUrl = (img) => {
        if (!img) return '';

        if (img.startsWith('http')) {
            return img;
        }

        return `${BACKEND_URL}${img}`;
    };

    // Add Food to Cart
    const handleAddToCart = async (foodId) => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        try {
            setAddingId(foodId);
            setCartMessage('');
            setCartError('');

            await addToCart(foodId, 1);

            setCartMessage('Food added to cart successfully!');
        } catch (error) {
            setCartError(
                error.response?.data?.message ||
                'Unable to add food to cart.'
            );
        } finally {
            setAddingId('');
        }
    };

    return (
        <main className="home-page">

            <section className="home-hero">
                <div className="hero-container container">

                    <div className="hero-content">
                        <h1>
                            Cravings don't
                            <br />
                            wait. <span>Neither</span>
                            <br />
                            should you.
                        </h1>

                        <p>
                            From your favourite comfort food to
                            something new, discover delicious meals
                            made for every moment.
                        </p>

                        <div className="hero-actions">
                            <a href="#menu-categories" className="hero-primary">
                                Explore Food <FiArrowUpRight />
                            </a>

                            <span className="hero-note">
                                Fresh choices. Easy ordering.
                            </span>
                        </div>

                        <div className="hero-info">
                            <div>
                                <FiClock />
                                <span>Easy Ordering</span>
                            </div>

                            <div>
                                <FiMapPin />
                                <span>Doorstep Delivery</span>
                            </div>
                        </div>
                    </div>

                    <div className="hero-image-section">
                        <div className="hero-image">
                            <img
                                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1100&q=85"
                                alt="Freshly prepared pizza"
                            />
                        </div>

                        <div className="hero-image-caption">
                            <span>MADE FOR FOOD LOVERS</span>
                            <h3>Make every meal memorable.</h3>
                        </div>
                    </div>

                </div>
            </section>

            <section className="category-section" id="menu-categories">
                <div className="container">

                    <div className="section-top">
                        <div>
                            <span className="section-label">
                                WHAT ARE YOU CRAVING?
                            </span>

                            <h2>Explore food categories</h2>

                            <p>
                                Find something delicious for every craving.
                            </p>
                        </div>
                    </div>

                    <div className="category-grid">

                        <div className="category-card">
                            <img
                                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80"
                                alt="Pizza"
                            />
                            <div className="category-overlay">
                                <h3>Pizza</h3>
                                <span>Explore collection</span>
                            </div>
                        </div>

                        <div className="category-card">
                            <img
                                src="https://images.unsplash.com/photo-1568901346375-23c9450c58bd?auto=format&fit=crop&w=600&q=80"
                                alt="Burger"
                            />
                            <div className="category-overlay">
                                <h3>Burgers</h3>
                                <span>Explore collection</span>
                            </div>
                        </div>

                        <div className="category-card">
                            <img
                                src="https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=600&q=80"
                                alt="Biryani"
                            />
                            <div className="category-overlay">
                                <h3>Biryani</h3>
                                <span>Explore collection</span>
                            </div>
                        </div>

                        <div className="category-card">
                            <img
                                src="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80"
                                alt="Desserts"
                            />
                            <div className="category-overlay">
                                <h3>Desserts</h3>
                                <span>Explore collection</span>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <section className="popular-food-section">
                <div className="container">

                    <div className="section-top">
                        <div>
                            <span className="section-label">
                                FROM OUR KITCHEN
                            </span>

                            <h2>Popular Food Items</h2>

                            <p>
                                Discover delicious meals available on SappBite.
                            </p>
                        </div>
                    </div>

                    {cartMessage && (
                        <p className="food-message">
                            {cartMessage}
                        </p>
                    )}

                    {cartError && (
                        <p className="food-message food-error">
                            {cartError}
                        </p>
                    )}

                    {loading && (
                        <p className="food-message">
                            Loading food items...
                        </p>
                    )}

                    {!loading && error && (
                        <p className="food-message food-error">
                            {error}
                        </p>
                    )}

                    {!loading && !error && foods.length === 0 && (
                        <p className="food-message">
                            No food items available right now.
                        </p>
                    )}

                    {!loading && !error && foods.length > 0 && (
                        <div className="food-grid">

                            {foods.map((food) => (
                                <article className="food-card" key={food._id}>

                                    <div className="food-card-image">
                                        {food.img ? (
                                            <img
                                                src={getImageUrl(food.img)}
                                                alt={food.name}
                                                loading="lazy"
                                            />
                                        ) : (
                                            <div className="food-no-image">
                                                Image Not Available
                                            </div>
                                        )}

                                        <span className="food-category">
                                            {food.category}
                                        </span>
                                    </div>

                                    <div className="food-card-content">
                                        <h3>{food.name}</h3>

                                        <p>{food.description}</p>

                                        <div className="food-card-bottom">
                                            <strong>
                                                ₹{Number(food.price).toLocaleString('en-IN')}
                                            </strong>

                                            <span className={
                                                food.isAvailable
                                                    ? 'available'
                                                    : 'unavailable'
                                            }>
                                                {food.isAvailable
                                                    ? 'Available'
                                                    : 'Unavailable'}
                                            </span>
                                        </div>

                                        <button
                                            type="button"
                                            className="home-add-btn"
                                            onClick={() => handleAddToCart(food._id)}
                                            disabled={
                                                !food.isAvailable ||
                                                addingId === food._id
                                            }
                                        >
                                            <FiShoppingCart />
                                            {addingId === food._id
                                                ? 'Adding...'
                                                : 'Add to Cart'}
                                        </button>
                                    </div>

                                </article>
                            ))}

                        </div>
                    )}

                </div>
            </section>

        </main>
    );
}

export default Home;

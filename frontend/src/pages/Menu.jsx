import { useState, useEffect, useMemo } from 'react';
import { FiSearch, FiSliders, FiShoppingCart } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import '../styles/Menu.css';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

function Menu() {
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { isAuthenticated } = useAuth();

    const [foods, setFoods] = useState([]);
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [addingId, setAddingId] = useState('');
    const [cartMessage, setCartMessage] = useState('');
    const [cartError, setCartError] = useState('');

    // Fetch All Food Items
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

    // Get Unique Food Categories
    const categories = useMemo(() => {
        const uniqueCategories = [
            ...new Set(
                foods.map(food => food.category).filter(Boolean)
            )
        ];

        return ['All', ...uniqueCategories];
    }, [foods]);

    // Search and Category Filtering
    const filteredFoods = useMemo(() => {
        return foods.filter(food => {
            const matchesCategory =
                selectedCategory === 'All' ||
                food.category?.toLowerCase() === selectedCategory.toLowerCase();

            const searchText = search.toLowerCase().trim();

            const matchesSearch =
                food.name?.toLowerCase().includes(searchText) ||
                food.description?.toLowerCase().includes(searchText) ||
                food.category?.toLowerCase().includes(searchText);

            return matchesCategory && matchesSearch;
        });
    }, [foods, search, selectedCategory]);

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
        <main className="menu-page">
            <section className="menu-content">
                <div className="container">

                    <div className="menu-toolbar">
                        <div className="menu-search">
                            <FiSearch />

                            <input
                                type="text"
                                placeholder="Search food, dishes or categories..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />

                            {search && (
                                <button
                                    type="button"
                                    onClick={() => setSearch('')}
                                    aria-label="Clear search"
                                >
                                    Clear
                                </button>
                            )}
                        </div>

                        <div className="menu-result-count">
                            <FiSliders />
                            <span>{filteredFoods.length} Items</span>
                        </div>
                    </div>

                    <div className="menu-categories">
                        {categories.map(category => (
                            <button
                                key={category}
                                type="button"
                                className={
                                    selectedCategory === category
                                        ? 'category-filter active'
                                        : 'category-filter'
                                }
                                onClick={() => setSelectedCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="menu-section-heading">
                        <div>
                            <span>FRESHLY SELECTED</span>
                            <h2>Our Food Menu</h2>
                        </div>

                        <p>
                            Showing {filteredFoods.length} of {foods.length} items
                        </p>
                    </div>

                    {cartMessage && (
                        <div className="menu-message">
                            {cartMessage}
                        </div>
                    )}

                    {cartError && (
                        <div className="menu-message menu-error">
                            {cartError}
                        </div>
                    )}

                    {loading && (
                        <div className="menu-message">
                            Loading delicious food...
                        </div>
                    )}

                    {!loading && error && (
                        <div className="menu-message menu-error">
                            {error}
                        </div>
                    )}

                    {!loading && !error && filteredFoods.length === 0 && (
                        <div className="menu-message">
                            <h3>No food items found</h3>
                            <p>
                                Try another search or select a different category.
                            </p>
                        </div>
                    )}

                    {!loading && !error && filteredFoods.length > 0 && (
                        <div className="menu-food-grid">
                            {filteredFoods.map(food => (
                                <article className="menu-food-card" key={food._id}>

                                    <div className="menu-food-image">
                                        {food.img ? (
                                            <img
                                                src={getImageUrl(food.img)}
                                                alt={food.name}
                                                loading="lazy"
                                                onError={(e) => {
                                                    e.currentTarget.style.display = 'none';
                                                    e.currentTarget.nextElementSibling.style.display = 'flex';
                                                }}
                                            />
                                        ) : null}

                                        <div
                                            className="menu-image-fallback"
                                            style={{
                                                display: food.img ? 'none' : 'flex'
                                            }}
                                        >
                                            Image unavailable
                                        </div>

                                        <span className="menu-food-category">
                                            {food.category}
                                        </span>
                                    </div>

                                    <div className="menu-food-details">
                                        <div className="menu-food-title">
                                            <h3>{food.name}</h3>

                                            <span className="menu-food-price">
                                                ₹{Number(food.price).toLocaleString('en-IN')}
                                            </span>
                                        </div>

                                        <p>{food.description}</p>

                                        <div className="menu-food-footer">
                                            <span className={
                                                food.isAvailable
                                                    ? 'menu-available'
                                                    : 'menu-unavailable'
                                            }>
                                                {food.isAvailable
                                                    ? 'Available'
                                                    : 'Currently Unavailable'}
                                            </span>

                                            <button
                                                type="button"
                                                className="menu-add-btn"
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

export default Menu;

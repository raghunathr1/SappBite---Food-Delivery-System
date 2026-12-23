import { useState, useEffect, useMemo } from 'react';
import {FiSearch, FiSliders, FiArrowUpRight} from 'react-icons/fi';
import api from '../services/api';
import '../styles/Menu.css';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

function Menu() {

    const [foods, setFoods] = useState([]);
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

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


    return (

        <main className="menu-page">

            {/* Menu Content */}
            <section className="menu-content">

                <div className="container">

                    {/* Search Section */}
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
                            <span>
                                {filteredFoods.length} Items
                            </span>
                        </div>

                    </div>


                    {/* Category Filters */}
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


                    {/* Menu Heading */}
                    <div className="menu-section-heading">

                        <div>
                            <span>FRESHLY SELECTED</span>
                            <h2>Our Food Menu</h2>
                        </div>

                        <p>
                            Showing {filteredFoods.length} of {foods.length} items
                        </p>

                    </div>


                    {/* Loading */}
                    {loading && (
                        <div className="menu-message">
                            Loading delicious food...
                        </div>
                    )}


                    {/* Error */}
                    {!loading && error && (
                        <div className="menu-message menu-error">
                            {error}
                        </div>
                    )}


                    {/* Empty Food List */}
                    {!loading && !error && filteredFoods.length === 0 && (
                        <div className="menu-message">

                            <h3>No food items found</h3>

                            <p>
                                Try another search or select a different category.
                            </p>

                        </div>
                    )}


                    {/* Food Grid */}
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

                                        <p>
                                            {food.description}
                                        </p>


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

                                            <span className="menu-food-arrow">
                                                <FiArrowUpRight />
                                            </span>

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

import {FiArrowUpRight, FiClock, FiMapPin} from 'react-icons/fi';
import '../styles/Home.css';

function Home() {

    return (
        <main className="home-page">

            {/* Hero Section */}
            <section className="home-hero">

                <div className="hero-container container">

                    {/* Left Content */}
                    <div className="hero-content">

                        <span className="hero-label">
                            GOOD FOOD, GOOD MOOD
                        </span>

                        <h1>
                            Cravings don't
                            <br />
                            wait. <span>Neither</span>
                            <br />
                            should you.
                        </h1>

                        <div className="hero-actions">

                            <a href="#menu-categories" className="hero-primary">
                                Explore Food <FiArrowUpRight />
                            </a>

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


                    {/* Right Food Image */}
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


            {/* Category Section */}
            <section className="category-section" id="menu-categories">

                <div className="container">

                    <div className="section-top">

                        <div>
                            <span className="section-label">
                                WHAT ARE YOU CRAVING?
                            </span>

                            <h2>
                                Explore food categories
                            </h2>

                            <p>
                                Find something delicious for every craving.
                            </p>
                        </div>

                        <a href="#menu-categories" className="view-all">
                            View Categories <FiArrowUpRight />
                        </a>

                    </div>


                    <div className="category-grid">

                        <div className="category-card">

                            <img
                                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80"
                                alt="Pizza"
                                loading="lazy"
                            />

                            <div className="category-overlay">
                                <h3>Pizza</h3>
                                <span>Explore collection</span>
                            </div>

                        </div>


                        <div className="category-card">

                            <img
                                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
                                alt="Burger"
                                loading="lazy"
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
                                loading="lazy"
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
                                loading="lazy"
                            />

                            <div className="category-overlay">
                                <h3>Desserts</h3>
                                <span>Explore collection</span>
                            </div>

                        </div>

                    </div>

                </div>

            </section>

        </main>
    );
}

export default Home;

import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {FiShoppingBag, FiMenu, FiX, FiUser, FiLogOut, FiPackage} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import '../styles/Navbar.css';

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);
    const { isAuthenticated, logout, user } = useAuth();
    const navigate = useNavigate();

    const closeMenu = () => {
        setMenuOpen(false);
    };

    const handleLogout = () => {
        logout();
        closeMenu();
        navigate('/login');
    };

    return (
        <header className="navbar-wrapper">

            <div className="navbar container">

                <Link to="/" className="navbar-logo" onClick={closeMenu}>
                    Sapp<span>Bite</span>
                </Link>

                <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>

                    <NavLink to="/" end onClick={closeMenu}>
                        Home
                    </NavLink>

                    <NavLink to="/menu" onClick={closeMenu}>
                        Menu
                    </NavLink>

                    <NavLink to="/about" onClick={closeMenu}>
                        About
                    </NavLink>

                    <NavLink to="/contact" onClick={closeMenu}>
                        Contact
                    </NavLink>

                    <NavLink to="/cart" onClick={closeMenu}>
                        <FiShoppingBag /> Cart
                    </NavLink>

                    {isAuthenticated && (
                        <>
                            <NavLink to="/my-orders" onClick={closeMenu}>
                                <FiPackage /> My Orders
                            </NavLink>

                            <NavLink to="/profile" onClick={closeMenu}>
                                <FiUser /> Profile
                            </NavLink>
                        </>
                    )}

                </nav>

                <div className="nav-actions">

                    {!isAuthenticated ? (

                        <Link
                            to="/login"
                            className="nav-login"
                            onClick={closeMenu}
                        >
                            Login
                        </Link>

                    ) : (

                        <>
                            {user?.name && (
                                <span className="nav-user-name">
                                    {user.name}
                                </span>
                            )}

                            <button
                                className="nav-logout"
                                onClick={handleLogout}
                            >
                                <FiLogOut />
                                Logout
                            </button>
                        </>

                    )}

                    <button
                        className="menu-toggle"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? <FiX /> : <FiMenu />}
                    </button>

                </div>

            </div>

        </header>
    );
}

export default Navbar;

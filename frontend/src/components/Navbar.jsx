import react, {useState} from 'react'
import {NavLink, Link} from 'react-router-dom'
import { FiShoppingCart, FiMenu, FiX } from 'react-icons/fi';
import '../styles/Navbar.css'

function Navbar(){
    const [openMenu, setOpenMenu] = useState(false)
    function closeMenu(){
        setOpenMenu(false)
    }
    return(
        <header className='navbar-wrapper'>
            <div className='navbar'>
                <Link to='/' className='navbar-logo' onClick={closeMenu}>Sapp<span>Bite</span></Link>
                <nav className={`nav-links ${openMenu ? 'open': ''}`}>
                    <NavLink to='/' end onClick={closeMenu}>Home</NavLink>
                    <NavLink to='/menu'onClick={closeMenu}>Menu</NavLink>
                    <NavLink to='/about' onClick={closeMenu}>About</NavLink>
                    <NavLink to='contact' onClick={closeMenu}>Contact</NavLink>
                    <NavLink to='/cart' onClick={closeMenu}><FiShoppingCart />Cart</NavLink>
                </nav>
                <div className='nav-actions'>
                    <Link to='/login' className='login-btn'>Login</Link>
                    <button className="menu-toggle" onClick={() => setOpenMenu(!openMenu)} aria-label={openMenu ? 'Close menu' : 'Open menu'} aria-expanded={openMenu}>{openMenu ? <FiX /> : <FiMenu />}</button>
                </div>
            </div>        
        </header>
    )
}
export default Navbar;
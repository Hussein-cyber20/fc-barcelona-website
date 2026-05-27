import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          ⚽ FC Barcelona
        </Link>

        {/* Hamburger button for mobile */}
        <button
          className="hamburger"
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Nav links */}
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li><NavLink to="/" end onClick={closeMenu}>Home</NavLink></li>
          <li><NavLink to="/squad" onClick={closeMenu}>Squad</NavLink></li>
          <li><NavLink to="/fixtures" onClick={closeMenu}>Fixtures</NavLink></li>
          <li><NavLink to="/history" onClick={closeMenu}>History</NavLink></li>
          <li><NavLink to="/gallery" onClick={closeMenu}>Gallery</NavLink></li>
          <li><NavLink to="/about" onClick={closeMenu}>About</NavLink></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;

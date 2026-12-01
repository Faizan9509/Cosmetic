
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="main-header">
      <div className="header-container">

        {/* Logo */}
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          <img
            src="/belle-bloom.png"
            alt="Belle & Bloom"
          />
        </Link>

        {/* Navigation */}
        <nav className={`nav-menu ${menuOpen ? "show-menu" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          <NavLink to="/products" onClick={closeMenu}>Products</NavLink>
         {/* <NavLink to="/offers" onClick={closeMenu}>Offers</NavLink>*/}
          <NavLink to="/gallery" onClick={closeMenu}>Gallery</NavLink>
          <NavLink to="/testimonials" onClick={closeMenu}>Testimonials</NavLink>
          <NavLink to="/faqs" onClick={closeMenu}>FAQs</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
        </nav>

        {/* Header Actions */}
        <div className="header-actions">
          <Link to="/cart" className="cart-link" aria-label="Shopping cart">
            <span className="cart-icon">♡</span>
            <span className="cart-text">Cart</span>
          </Link>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

      </div>
    </header>
  );
}

export default Header;

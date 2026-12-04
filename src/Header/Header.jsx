
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";
import { useCart } from "../Cart/CartContext";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const { cartCount } = useCart();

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
         {/* <NavLink to="/testimonials" onClick={closeMenu}>Testimonials</NavLink> */}
          <NavLink to="/faq" onClick={closeMenu}>FAQs</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
        </nav>

        {/* Header Actions */}
        <div className="header-actions">
          <Link to="/cart" className="header-cart">
            <span className="cart-heart">🛒</span>
             Cart
             <span className="cart-count">{cartCount}</span>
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

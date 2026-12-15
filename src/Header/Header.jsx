
import React, { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "./Header.css";
import { useCart } from "../Cart/CartContext";
import { useCustomer } from "../Customer/CustomerContext";

const API_BASE_URL = "http://192.168.1.27/belle-bloom-api";
const API_URL = `${API_BASE_URL}/products/`;

const getProductImageUrl = (image) => {
  if (!image) return "";

  const cleanImage = image.trim();

  if (/^https?:\/\//i.test(cleanImage)) return cleanImage;

  const imagePath = cleanImage.replace(/^\/+/, "");

  if (imagePath.startsWith("uploads/")) {
    return `${API_BASE_URL}/${imagePath}`;
  }

  return `/${imagePath}`;
};

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerSearch, setHeaderSearch] = useState("");
  const [allProducts, setAllProducts] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const { cartCount } = useCart();
  const { customer, loading } = useCustomer();

  // Fetch products for live header search
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (data.success && Array.isArray(data.products)) {
          setAllProducts(data.products);
        }
      } catch (error) {
        console.error("Header product search error:", error);
      }
    };

    fetchProducts();
  }, []);

  // Find matching products
  const suggestions = useMemo(() => {
    const query = headerSearch.trim().toLowerCase();

    if (!query) return [];

    return allProducts
      .filter((product) =>
        [
          product.name,
          product.category,
          product.description || "",
        ].some((value) => value.toLowerCase().includes(query))
      )
      .slice(0, 5);
  }, [allProducts, headerSearch]);

  const openProduct = (product) => {
    setHeaderSearch("");
    setShowSuggestions(false);
    closeMenu();

    navigate(
      `/products?search=${encodeURIComponent(product.name)}&product=${product.id}`
    );
  };

  const handleHeaderSearch = (event) => {
    event.preventDefault();

    const query = headerSearch.trim();
    if (!query) return;

    setShowSuggestions(false);
    closeMenu();

    navigate(`/products?search=${encodeURIComponent(query)}`);
  };

  return (
    <header className="main-header">
      <div className="header-container">

        {/* Logo */}
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          <img src="/belle-bloom.png" alt="Belle & Bloom" />
        </Link>

        {/* Navigation */}
        <nav className={`nav-menu ${menuOpen ? "show-menu" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          <NavLink to="/products" onClick={closeMenu}>Products</NavLink>
          <NavLink to="/gallery" onClick={closeMenu}>Gallery</NavLink>
          <NavLink to="/faq" onClick={closeMenu}>FAQs</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
        </nav>

        {/* Header Actions */}
        <div className="header-actions">

          {/* Premium Live Product Search */}
          <div className="header-search-container">
            <form
              className="header-search-form"
              onSubmit={handleHeaderSearch}
            >
              <span className="header-search-icon">⌕</span>

              <input
                type="text"
                className="header-search-input"
                placeholder="Find your beauty..."
                value={headerSearch}
                onChange={(e) => {
                  setHeaderSearch(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                aria-label="Search products"
              />

              <button type="submit" aria-label="Search">
                <span>⌕</span>
              </button>
            </form>

            {showSuggestions && headerSearch.trim() && (
              <div className="header-search-suggestions">
                {suggestions.length > 0 ? (
                  suggestions.map((product) => (
                    <button
                      type="button"
                      className="header-suggestion-item"
                      key={product.id}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => openProduct(product)}
                    >
                      <img
                        src={getProductImageUrl(product.image)}
                        alt={product.name}
                      />

                      <span className="header-suggestion-details">
                        <strong>{product.name}</strong>
                        <small>{product.category}</small>
                        <b>
                          ₹{Number(product.price).toLocaleString("en-IN")}
                        </b>
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="header-no-suggestions">
                    No matching products found.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Cart */}
          <Link to="/cart" className="header-cart" onClick={closeMenu}>
            <span className="cart-heart">🛒</span>
            Cart
            <span className="cart-count">{cartCount}</span>
          </Link>

          {/* Login / My Account */}
          {!loading && (
            <Link
              to={customer ? "/account" : "/login"}
              className="header-login-button"
              onClick={closeMenu}
            >
              {customer ? "My Account" : "Login"}
            </Link>
          )}

          {/* Mobile Menu */}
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

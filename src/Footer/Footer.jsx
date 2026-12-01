import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="main-footer">

      <div className="footer-container">

        {/* Brand Information */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img
              src="/belle-bloom-logo.png"
              alt="Belle & Bloom"
            />
          </Link>

          <p>
            Discover beauty, elegance and style with our
            carefully selected collection of cosmetics
            and accessories.
          </p>

          <div className="social-links">
            <a href="https://instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">IG</a>
            <a href="https://facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">FB</a>
            <a href="https://pinterest.com/" target="_blank" rel="noreferrer" aria-label="Pinterest">P</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/products">Our Products</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        {/* Shopping */}
        <div className="footer-column">
          <h3>Shopping</h3>
          <Link to="/products">Skincare</Link>
          <Link to="/products">Makeup</Link>
          <Link to="/products">Accessories</Link>
          <Link to="/products">Fragrances</Link>
          <Link to="/offers">Special Offers</Link>
        </div>

        {/* Customer Support */}
        <div className="footer-column">
          <h3>Customer Care</h3>
          <Link to="/faqs">FAQs</Link>
          <Link to="/contact">Help & Support</Link>
          <Link to="/testimonials">Customer Reviews</Link>
          <Link to="/contact">Send an Enquiry</Link>
        </div>

        {/* Contact */}
        <div className="footer-column footer-contact">
          <h3>Get In Touch</h3>
          <p><span>✉</span> hello@belleandbloom.com</p>
          <p><span>⌖</span> India</p>
          <p><span>♡</span> Beauty • Style • Elegance</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Belle & Bloom. All Rights Reserved.</p>
        <p>Made with ♡ for beauty lovers.</p>
      </div>

    </footer>
  );
}

export default Footer;
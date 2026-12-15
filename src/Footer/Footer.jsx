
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
              src="/belle-bloom.png"
              alt="Belle & Bloom"
              className="footer-logo-image"
            />
          </Link>

          <p>
            Discover beauty, elegance and style with our
            carefully selected collection of cosmetics
            and accessories.
          </p>

          {/* Social Media Logos */}
          <div className="social-links">

            {/* Instagram */}
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="social-icon instagram"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle
                  cx="18"
                  cy="6"
                  r="1.2"
                  fill="currentColor"
                />
              </svg>
            </a>

            {/* Facebook */}
            <a
              href="https://facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="social-icon facebook"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13h2.8v8z"
                />
              </svg>
            </a>

            {/* Pinterest */}
            <a
              href="https://pinterest.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Pinterest"
              className="social-icon pinterest"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M12 2a10 10 0 0 0-3.6 19.3c0-.8 0-1.7.2-2.5l1.3-5.5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.3-.9 3.5-.3 1 .5 1.8 1.5 1.8 1.8 0 3-2.3 3-5 0-2.1-1.4-3.7-3.9-3.7-2.9 0-4.7 2.2-4.7 4.6 0 .8.2 1.4.6 1.9.2.2.2.3.1.6l-.2.8c-.1.3-.3.4-.6.3-1.3-.5-1.9-1.9-1.9-3.4 0-2.5 2.1-5.6 6.4-5.6 3.4 0 5.7 2.5 5.7 5.2 0 3.6-2 6.3-5 6.3-1 0-2-.6-2.3-1.2l-.7 2.7c-.2.8-.6 1.7-1 2.3A10 10 0 1 0 12 2"
                />
              </svg>
            </a>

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
          <p><span>✉</span> bellaandbloom@gmail.com</p>
          <p><span>⌖</span> India</p>
          <p><span>♡</span> Beauty • Style • Elegance</p>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Belle & Bloom. All Rights Reserved.
        </p>
        <p>Made with ♡ for beauty lovers.</p>
      </div>

    </footer>
  );
}

export default Footer;

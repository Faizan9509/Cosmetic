
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "./CartContext";
import "./Cart.css";

// API Configuration
const API_BASE_URL = "http://localhost/belle-bloom-api";

// Convert product image paths into valid URLs
const getProductImageUrl = (image) => {
  if (!image) return "";

  const cleanImage = image.trim();

  // If image already has a complete URL
  if (/^https?:\/\//i.test(cleanImage)) {
    return cleanImage;
  }

  const imagePath = cleanImage.replace(/^\/+/, "");

  // Images stored inside the uploads folder
  if (imagePath.startsWith("uploads/")) {
    return `${API_BASE_URL}/${imagePath}`;
  }

  return `/${imagePath}`;
};

function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    cartTotal,
  } = useCart();

  // WhatsApp Checkout
  const handleWhatsAppCheckout = () => {
    const phoneNumber = "9104079808";

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    // Generate order details
    const orderDetails = cartItems
      .map((item, index) => {
        return (
          `${index + 1}. ${item.name}\n` +
          `Category: ${item.category}\n` +
          `Quantity: ${item.quantity}\n` +
          `Price: ₹${item.price}\n` +
          `Subtotal: ₹${item.price * item.quantity}`
        );
      })
      .join("\n\n");

    // Create WhatsApp message
    const message = `
Hello Belle & Bloom! 🌸

I would like to place an order.

*ORDER DETAILS*

${orderDetails}

-------------------------
*Subtotal: ₹${cartTotal}*
*Delivery: Free*
*Total Amount: ₹${cartTotal}*
-------------------------

Please confirm my order.

Thank you! 💚
`;

    // Open WhatsApp
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="cart-page">

      {/* Cart Heading */}
      <div className="cart-heading">
        <span>YOUR BEAUTY SELECTION</span>
        <h1>Shopping Cart</h1>
        <p>Your favourite finds, all in one place.</p>
      </div>

      {cartItems.length === 0 ? (
        /* Empty Cart */
        <div className="empty-cart">
          <div className="empty-cart-icon">♡</div>

          <h2>Your cart is waiting to bloom!</h2>

          <p>You haven't added any products yet.</p>

          <Link to="/products" className="cart-shop-btn">
            Explore Products →
          </Link>
        </div>
      ) : (
        <div className="cart-layout">

          {/* Cart Items */}
          <div className="cart-items">

            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>

                {/* Product Image */}
                <img
                  src={getProductImageUrl(item.image)}
                  alt={item.name}
                />

                {/* Product Information */}
                <div className="cart-item-info">

                  <span>{item.category}</span>

                  <h3>{item.name}</h3>

                  <strong>₹{item.price}</strong>

                  {/* Quantity Controls */}
                  <div className="quantity-controls">

                    <button
                      type="button"
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>

                  </div>

                  {/* Remove Product */}
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>

                </div>

                {/* Item Total */}
                <strong className="item-total">
                  ₹{item.price * item.quantity}
                </strong>

              </div>
            ))}

          </div>

          {/* Order Summary */}
          <aside className="cart-summary" data-aos="fade-left">

            <h2>Order Summary</h2>

            <div>
              <span>Subtotal</span>
              <strong>₹{cartTotal}</strong>
            </div>

            <div>
              <span>Delivery</span>
              <strong>Free</strong>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <strong>₹{cartTotal}</strong>
            </div>

            {/* WhatsApp Checkout */}
            <button
              type="button"
              className="checkout-btn"
              onClick={handleWhatsAppCheckout}
            >
              Proceed to Checkout →
            </button>

            {/* Clear Cart */}
            <button
              type="button"
              className="clear-cart-btn"
              onClick={clearCart}
            >
              Clear Cart
            </button>

            {/* Continue Shopping */}
            <Link
              to="/products"
              className="continue-shopping"
            >
              ← Continue Shopping
            </Link>

          </aside>

        </div>
      )}

    </main>
  );
}

export default Cart;

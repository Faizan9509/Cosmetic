
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "./CartContext";
import "./Cart.css";

function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    cartTotal,
  } = useCart();

  return (
    <main className="cart-page">
      <div className="cart-heading">
        <span>YOUR BEAUTY SELECTION</span>
        <h1>Shopping Cart</h1>
        <p>Your favourite finds, all in one place.</p>
      </div>

      {cartItems.length === 0 ? (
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
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <span>{item.category}</span>
                  <h3>{item.name}</h3>
                  <strong>₹{item.price}</strong>

                  <div className="quantity-controls">
                    <button onClick={() => decreaseQuantity(item.id)}>
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increaseQuantity(item.id)}>
                      +
                    </button>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>

                <strong className="item-total">
                  ₹{item.price * item.quantity}
                </strong>
              </div>
            ))}
          </div>

          <aside className="cart-summary">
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

            <button className="checkout-btn">
              Proceed to Checkout →
            </button>

            <button className="clear-cart-btn" onClick={clearCart}>
              Clear Cart
            </button>

            <Link to="/products" className="continue-shopping">
              ← Continue Shopping
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Cart;

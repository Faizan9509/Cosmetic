
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCustomer } from "./CustomerContext";
import "./Customer.css";

function CustomerLogin() {
  const { login } = useCustomer();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await login(
      formData.email,
      formData.password
    );

    setLoading(false);

    if (result.success) {
      navigate("/account");
    } else {
      setError(result.message || "Invalid email or password.");
    }
  };

  return (
    <div className="customer-auth-page">
      <div className="customer-auth-card">
        <p className="customer-auth-brand">Belle & Bloom</p>
        <h2>Welcome Back</h2>
        <p className="customer-auth-subtitle">
          Login to access your Belle & Bloom account.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="customer-form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="customer-form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {error && <p className="customer-error">{error}</p>}

          <button
            type="submit"
            className="customer-auth-button"
            disabled={loading}
          >
            {loading ? "Logging In..." : "Login"}
          </button>
        </form>

        <p className="customer-auth-switch">
          Don't have an account? <Link to="/register">Create Account</Link>
        </p>
      </div>
    </div>
  );
}

export default CustomerLogin;

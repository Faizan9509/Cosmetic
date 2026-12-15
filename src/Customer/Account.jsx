
import React from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useCustomer } from "./CustomerContext";
import "./Customer.css";

function Account() {
  const { customer, loading, logout } = useCustomer();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const result = await logout();

    if (result.success) {
      navigate("/login");
    } else {
      alert(result.message || "Unable to log out. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="customer-account-page">
        Checking your account...
      </div>
    );
  }

  if (!customer) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="customer-account-page">
      <div className="customer-account-card">
        <p className="customer-auth-brand">Belle & Bloom</p>
        <h2>My Account</h2>
        <p className="customer-auth-subtitle">
          Welcome to your personal account.
        </p>

        <div className="customer-account-details">
          <div>
            <span>Full Name</span>
            <strong>{customer.name}</strong>
          </div>

          <div>
            <span>Email Address</span>
            <strong>{customer.email}</strong>
          </div>
        </div>

        <button
          className="customer-auth-button customer-logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Account;

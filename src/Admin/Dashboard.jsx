
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";

const API = "http://localhost/belle-bloom-api/admin";

function Dashboard() {
  const navigate = useNavigate();

  const [checking, setChecking] = useState(true);
  const [productCount, setProductCount] = useState(0);
  const [enquiryCount, setEnquiryCount] = useState(0);
  const [customerCount, setCustomerCount] = useState(0);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        // Fetch product, enquiry and customer counts
        const [
          productResponse,
          enquiryResponse,
          activityResponse,
        ] = await Promise.all([
          fetch(`${API}/product/list.php`, {
            credentials: "include",
          }),
          fetch(`${API}/enquiries/list.php`, {
            credentials: "include",
          }),
          fetch(`${API}/customers/activity.php`, {
            credentials: "include",
          }),
        ]);

        // Redirect if admin session has expired
        if (
          productResponse.status === 401 ||
          enquiryResponse.status === 401 ||
          activityResponse.status === 401
        ) {
          navigate("/admin/login", { replace: true });
          return;
        }

        const productData = await productResponse.json();
        const enquiryData = await enquiryResponse.json();
        const activityData = await activityResponse.json();

        if (productResponse.ok && productData.success) {
          setProductCount(
            productData.count ?? productData.products?.length ?? 0
          );
        }

        if (enquiryResponse.ok && enquiryData.success) {
          setEnquiryCount(
            enquiryData.count ?? enquiryData.enquiries?.length ?? 0
          );
        }

        if (activityResponse.ok && activityData.success) {
          setCustomerCount(activityData.totalCustomers ?? 0);
        }
      } catch (error) {
        console.error("Dashboard Error:", error);
      } finally {
        setChecking(false);
      }
    };

    loadDashboard();
  }, [navigate]);

  if (checking) {
    return (
      <div className="admin-loading">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="admin-dashboard-content">

      {/* Welcome Section */}
      <section className="admin-welcome">
        <h2>Welcome Back!</h2>
        <p>
          Manage your products and customer enquiries
          from one place.
        </p>
      </section>

      {/* Statistics */}
      <section className="admin-stats">

        <div className="admin-stat-card">
          <span>Total Products</span>
          <h2>{productCount}</h2>
          <p>Products currently in your store</p>

          <button onClick={() => navigate("/admin/products")}>
            Manage Products →
          </button>
        </div>

        <div className="admin-stat-card">
          <span>Customer Enquiries</span>
          <h2>{enquiryCount}</h2>
          <p>Messages received from customers</p>

          <button onClick={() => navigate("/admin/enquiries")}>
            View Enquiries →
          </button>
        </div>

        <div className="admin-stat-card">
          <span>Total Customers</span>
          <h2>{customerCount}</h2>
          <p>Registered customers in your store</p>

          <button onClick={() => navigate("/admin/customer-activity")}>
            View Customer Activity →
          </button>
        </div>

      </section>

      {/* Quick Actions */}
      <h2 className="admin-section-title">
        Quick Actions
      </h2>

      <section className="admin-actions">

        <button onClick={() => navigate("/admin/products")}>
          <span>Manage Products</span>
          <small>
            Add, edit and delete store products
          </small>
        </button>

        <button onClick={() => navigate("/admin/products/add")}>
          <span>Add New Product</span>
          <small>
            Add a new item to your store
          </small>
        </button>

        <button onClick={() => navigate("/admin/enquiries")}>
          <span>Customer Enquiries</span>
          <small>
            Read customer messages and contact details
          </small>
        </button>

        <button onClick={() => navigate("/admin/customer-activity")}>
          <span>Customer Activity</span>
          <small>
            View customer registrations and login history
          </small>
        </button>

      </section>

    </div>
  );
}

export default Dashboard;

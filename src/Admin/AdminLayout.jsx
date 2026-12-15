
import React, { useEffect, useState } from "react";
import {
  Outlet,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";
import "./Admin.css";

const API = "http://localhost/belle-bloom-api/admin";

function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const [checking, setChecking] = useState(true);

  const pageTitles = {
    "/admin/dashboard": "Dashboard",
    "/admin/products": "Products Management",
    "/admin/products/add": "Add Product",
    "/admin/enquiries": "Customer Enquiries",
    "/admin/customer-activity": "Customer Activity",
  };

  const pageTitle =
    location.pathname.startsWith("/admin/products/edit/")
      ? "Edit Product"
      : pageTitles[location.pathname] || "Admin Panel";

  useEffect(() => {
    const verifyAdmin = async () => {
      try {
        const response = await fetch(`${API}/check.php`, {
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok || !data.authenticated) {
          navigate("/admin/login", { replace: true });
          return;
        }

        setChecking(false);
      } catch (error) {
        navigate("/admin/login", { replace: true });
      }
    };

    verifyAdmin();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      const response = await fetch(`${API}/logout.php`, {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Logout failed.");
      }

      navigate("/admin/login", { replace: true });
    } catch (error) {
      alert("Unable to logout. Please try again.");
    }
  };

  if (checking) {
    return (
      <div className="admin-loading">
        Checking authentication...
      </div>
    );
  }

  return (
    <div className="admin-layout">

      <aside className="admin-sidebar">

        <div className="admin-brand">
          <h2>Belle & Bloom</h2>
          <p>ADMIN PANEL</p>
        </div>

        <nav className="admin-navigation">

          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) => isActive ? "active" : ""}
          >
            <span>⌂</span>
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/products"
            className={({ isActive }) => isActive ? "active" : ""}
          >
            <span>▣</span>
            Products
          </NavLink>

          <NavLink
            to="/admin/enquiries"
            className={({ isActive }) => isActive ? "active" : ""}
          >
            <span>✉</span>
            Customer Enquiries
          </NavLink>

          <NavLink
            to="/admin/customer-activity"
            className={({ isActive }) => isActive ? "active" : ""}
          >
            <span>◷</span>
            Customer Activity
          </NavLink>

        </nav>

        <button
          className="admin-logout"
          onClick={handleLogout}
        >
          Logout
        </button>

      </aside>

      <div className="admin-content">

        <header className="admin-layout-topbar">
          <div>
            <h1>{pageTitle}</h1>
            <p>Welcome to Belle & Bloom administration.</p>
          </div>

          <div className="admin-user">
            <span className="admin-user-avatar">A</span>
            Administrator
          </div>
        </header>

        <main className="admin-page-content">
          <Outlet />
        </main>

      </div>
    </div>
  );
}

export default AdminLayout;

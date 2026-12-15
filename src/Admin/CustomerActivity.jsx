
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function CustomerActivity() {
  const navigate = useNavigate();

  const [activities, setActivities] = useState([]);

  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalRegistrations: 0,
    totalLogins: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch customer activity from PHP API
  const fetchActivity = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://localhost/belle-bloom-api/admin/customers/activity.php",
        {
          method: "GET",
          credentials: "include",
          headers: {
            Accept: "application/json",
          },
        }
      );

      const data = await response.json();

      if (response.status === 401) {
        navigate("/admin/login");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to load customer activity."
        );
      }

      setActivities(data.activities || []);

      setStats({
        totalCustomers: data.totalCustomers || 0,
        totalRegistrations: data.totalRegistrations || 0,
        totalLogins: data.totalLogins || 0,
      });
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  // Load activity when component opens
  useEffect(() => {
    fetchActivity();
  }, [fetchActivity]);

  // Format date and time
  const formatDate = (date) => {
    return new Date(date.replace(" ", "T")).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="admin-dashboard-content customer-activity-page">

      {/* Page Header */}
      <div className="customer-activity-header">
        <div>
          <h2 className="admin-section-title">
            Customer Activity
          </h2>
          <p>
            Monitor customer registrations and login activity.
          </p>
        </div>

        <button
          className="activity-refresh-btn"
          onClick={fetchActivity}
          disabled={loading}
        >
          {loading ? "Refreshing..." : "↻ Refresh"}
        </button>
      </div>

      {/* Summary Cards */}
      <div className="activity-stats-grid">

        <div className="activity-stat-card">
          <span className="activity-stat-icon">👥</span>
          <div>
            <p>Total Customers</p>
            <h3>{stats.totalCustomers}</h3>
          </div>
        </div>

        <div className="activity-stat-card">
          <span className="activity-stat-icon">✦</span>
          <div>
            <p>Registrations</p>
            <h3>{stats.totalRegistrations}</h3>
          </div>
        </div>

        <div className="activity-stat-card">
          <span className="activity-stat-icon">↗</span>
          <div>
            <p>Logins</p>
            <h3>{stats.totalLogins}</h3>
          </div>
        </div>

      </div>

      {/* Customer Activity Table */}
      <div className="activity-table-section">
        <h3>Recent Customer Activity</h3>

        {loading ? (
          <p className="activity-message">
            Loading customer activity...
          </p>
        ) : error ? (
          <div className="activity-error">
            <p>{error}</p>
            <button onClick={fetchActivity}>
              Try Again
            </button>
          </div>
        ) : activities.length === 0 ? (
          <p className="activity-message">
            No customer activity recorded yet.
          </p>
        ) : (
          <div className="activity-table-wrapper">
            <table className="activity-table">

              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Email</th>
                  <th>Activity</th>
                  <th>Date & Time</th>
                </tr>
              </thead>

              <tbody>
                {activities.map((activity) => (
                  <tr key={activity.id}>
                    <td>{activity.name}</td>
                    <td>{activity.email}</td>

                    <td>
                      <span
                        className={`activity-badge ${
                          activity.activity_type === "registration"
                            ? "registration-badge"
                            : "login-badge"
                        }`}
                      >
                        {activity.activity_type === "registration"
                          ? "Registration"
                          : "Login"}
                      </span>
                    </td>

                    <td>
                      {formatDate(activity.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </div>

    </div>
  );
}

export default CustomerActivity;

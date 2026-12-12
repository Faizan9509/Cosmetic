
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";

const API =
  "http://localhost/belle-bloom-api/admin/enquiries/list.php";

function Enquiries() {
  const navigate = useNavigate();

  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEnquiries = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API, {
        method: "GET",
        credentials: "include",
        headers: {
          Accept: "application/json",
        },
      });

      const data = await response.json();

      if (response.status === 401) {
        navigate("/admin/login", { replace: true });
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to fetch customer enquiries."
        );
      }

      setEnquiries(data.enquiries || []);

    } catch (err) {
      console.error("Enquiries API Error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date.replace(" ", "T"));

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="admin-products-page">

      <div className="admin-products-header">
        <div>
          <h1>Customer Enquiries</h1>
          <p>
            View messages submitted through your Belle & Bloom contact form.
          </p>
        </div>
      </div>

      <div className="admin-products-summary">
        <div>
          <span>Total Enquiries</span>
          <h2>{enquiries.length}</h2>
        </div>
      </div>

      {loading ? (
        <p className="admin-loading">
          Loading customer enquiries...
        </p>

      ) : error ? (
        <div className="admin-error">
          <p>{error}</p>
          <button onClick={fetchEnquiries}>
            Try Again
          </button>
        </div>

      ) : enquiries.length === 0 ? (
        <p>No customer enquiries found.</p>

      ) : (
        <div className="admin-table-container">
          <table className="admin-products-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Customer Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Message</th>
                <th>Date Submitted</th>
              </tr>
            </thead>

            <tbody>
              {enquiries.map((enquiry) => (
                <tr key={enquiry.id}>
                  <td>{enquiry.id}</td>

                  <td>{enquiry.name}</td>

                  <td>
                    <a href={`mailto:${enquiry.email}`}>
                      {enquiry.email}
                    </a>
                  </td>

                  <td>{enquiry.phone || "Not provided"}</td>

                  <td className="admin-enquiry-message">
                    {enquiry.message}
                  </td>

                  <td>{formatDate(enquiry.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <button
        className="admin-refresh-button"
        onClick={fetchEnquiries}
        disabled={loading}
      >
        {loading ? "Refreshing..." : "Refresh Enquiries"}
      </button>

    </div>
  );
}

export default Enquiries;

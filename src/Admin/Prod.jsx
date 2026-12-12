
import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";

const API = "http://localhost/belle-bloom-api/admin/product/list.php";

// Correct product image paths

const getImageUrl = (image) => {
  if (!image) return "";

  if (/^https?:\/\//i.test(image)) {
    return image;
  }

  const cleanImage = image.replace(/^\/+/, "");

  if (cleanImage.startsWith("uploads/")) {
    return `http://localhost/belle-bloom-api/${cleanImage}`;
  }

  return `/${cleanImage}`;
};


function Products() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch products from the database
  const fetchProducts = useCallback(async () => {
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

      const responseText = await response.text();

      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error(
          "The server did not return valid JSON. Please check your PHP API."
        );
      }

      // Check admin authentication
      if (response.status === 401) {
        navigate("/admin/login", { replace: true });
        return;
      }

      // Check API response
      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to fetch products."
        );
      }

      // Store products
      const productList = data.products || [];
      setProducts(productList);

      // Display image paths in Console
      console.table(
        productList.map((product) => ({
          id: product.id,
          name: product.name,
          image: product.image,
          resolvedImage: getImageUrl(product.image),
        }))
      );

    } catch (err) {
      console.error("Product API Error:", err);
      setError(err.message || "Something went wrong.");

    } finally {
      setLoading(false);
    }
  }, [navigate]);

  // Load products when page opens
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Delete functionality will be connected later
  
const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this product?"
  );

  if (!confirmDelete) return;

  try {
    const response = await fetch(
      "http://localhost/belle-bloom-api/admin/product/delete.php",
      {
        method: "DELETE",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ id }),
      }
    );

    const data = await response.json();

    if (response.status === 401) {
      navigate("/admin/login", { replace: true });
      return;
    }

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Unable to delete product.");
    }

    alert("Product deleted successfully!");

    await fetchProducts();

  } catch (err) {
    console.error("Delete Product Error:", err);
    alert(err.message || "Something went wrong.");
  }
};


  return (
    <div className="admin-products-page">

      {/* Page Header */}
      <div className="admin-products-header">
        <div>
          <h1>Products Management</h1>
          <p>
            Manage all products in your Belle & Bloom store.
          </p>
        </div>

        <button
          className="admin-add-button"
          onClick={() => navigate("/admin/products/add")}
        >
          + Add Product
        </button>
      </div>

      {/* Product Summary */}
      <div className="admin-products-summary">
        <div>
          <span>Total Products</span>
          <h2>{products.length}</h2>
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <p className="admin-loading">
          Loading products...
        </p>

      ) : error ? (
        <div className="admin-error">
          <p>{error}</p>
          <button onClick={fetchProducts}>
            Try Again
          </button>
        </div>

      ) : products.length === 0 ? (
        <p>No products found.</p>

      ) : (

        /* Products Table */
        <div className="admin-table-container">
          <table className="admin-products-table">

            <thead>
              <tr>
                <th>ID</th>
                <th>Image</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Old Price</th>
                <th>Tag</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id}>

                  <td>{product.id}</td>

                  <td>
                    <img
                      src={getImageUrl(product.image)}
                      alt={product.name}
                      className="admin-product-image"
                      onError={(e) => {
                        console.error(
                          "Image failed to load:",
                          getImageUrl(product.image)
                        );
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </td>

                  <td>{product.name}</td>
                  <td>{product.category}</td>

                  <td>
                    ₹{Number(product.price || 0).toLocaleString("en-IN")}
                  </td>

                  <td>
                    {product.oldPrice != null
                      ? `₹${Number(product.oldPrice).toLocaleString("en-IN")}`
                      : "—"}
                  </td>

                  <td>
                    <span className="admin-product-tag">
                      {product.tag || "None"}
                    </span>
                  </td>

                  <td>
                    <div className="admin-product-actions">

                      <button
                        className="admin-edit-button"
                        onClick={() =>
                          navigate(`/admin/products/edit/${product.id}`)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="admin-delete-button"
                        onClick={() => handleDelete(product.id)}
                      >
                        Delete
                      </button>

                    </div>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}

      {/* Refresh Button */}
      <button
        className="admin-refresh-button"
        onClick={fetchProducts}
        disabled={loading}
      >
        {loading ? "Refreshing..." : "Refresh Products"}
      </button>

    </div>
  );
}

export default Products;


import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";

const API = "http://localhost/belle-bloom-api/admin/product/add.php";
const UPLOAD_API = "http://localhost/belle-bloom-api/admin/product/upload.php";

function AddProduct() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    price: "",
    oldPrice: "",
    tag: "",
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Create and clean up image preview
  useEffect(() => {
    if (!selectedImage) {
      setPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(selectedImage);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [selectedImage]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    setError("");
    setSuccess("");

    if (!file) {
      setSelectedImage(null);
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Only JPG, PNG and WEBP images are allowed.");
      e.target.value = "";
      setSelectedImage(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be smaller than 5 MB.");
      e.target.value = "";
      setSelectedImage(null);
      return;
    }

    setSelectedImage(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      let imagePath = "";

      // Step 1: Upload image if selected
      if (selectedImage) {
        const imageFormData = new FormData();
        imageFormData.append("image", selectedImage);

        const uploadResponse = await fetch(UPLOAD_API, {
          method: "POST",
          credentials: "include",
          body: imageFormData,
        });

        const uploadData = await uploadResponse.json();

        if (uploadResponse.status === 401) {
          navigate("/admin/login", { replace: true });
          return;
        }

        if (!uploadResponse.ok || !uploadData.success) {
          throw new Error(
            uploadData.message || "Image upload failed."
          );
        }

        imagePath = uploadData.image;
      }

      // Step 2: Save product details
      const response = await fetch(API, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          oldPrice:
            formData.oldPrice === ""
              ? null
              : Number(formData.oldPrice),
          image: imagePath,
        }),
      });

      const data = await response.json();

      if (response.status === 401) {
        navigate("/admin/login", { replace: true });
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to add product.");
      }

      setSuccess("Product added successfully!");

      setFormData({
        name: "",
        category: "",
        description: "",
        price: "",
        oldPrice: "",
        tag: "",
      });

      setSelectedImage(null);

      const fileInput = document.getElementById("product-image");
      if (fileInput) fileInput.value = "";

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-products-page">

      <div className="admin-products-header">
        <div>
          <h1>Add New Product</h1>
          <p>Add a new product to your Belle & Bloom store.</p>
        </div>

        <button
          className="admin-refresh-button"
          onClick={() => navigate("/admin/products")}
        >
          Back to Products
        </button>
      </div>

      <form className="admin-product-form" onSubmit={handleSubmit}>

        <div className="admin-form-group">
          <label>Product Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter product name"
            maxLength={150}
            required
          />
        </div>

        <div className="admin-form-group">
          <label>Category *</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Skincare">Skincare</option>
            <option value="Makeup">Makeup</option>
            <option value="Fragrance">Fragrance</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>

        <div className="admin-form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter product description"
            rows="4"
          />
        </div>

        <div className="admin-form-row">
          <div className="admin-form-group">
            <label>Price (₹) *</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Enter price"
              min="0"
              step="0.01"
              required
            />
          </div>

          <div className="admin-form-group">
            <label>Old Price (₹)</label>
            <input
              type="number"
              name="oldPrice"
              value={formData.oldPrice}
              onChange={handleChange}
              placeholder="Enter old price"
              min="0"
              step="0.01"
            />
          </div>
        </div>

        {/* Product Image Upload */}
        <div className="admin-form-group">
          <label>Product Image</label>

          <input
            id="product-image"
            type="file"
            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
            onChange={handleImageChange}
          />

          <small>
            Select JPG, PNG or WEBP image. Maximum size: 5 MB.
          </small>

          {preview && (
            <div style={{ marginTop: "15px" }}>
              <p>Image Preview:</p>
              <img
                src={preview}
                alt="Product preview"
                style={{
                  width: "160px",
                  height: "160px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  border: "1px solid #ddd",
                }}
              />

              <br />

              <button
                type="button"
                className="admin-refresh-button"
                style={{ marginTop: "10px" }}
                onClick={() => {
                  setSelectedImage(null);
                  document.getElementById("product-image").value = "";
                }}
              >
                Remove Image
              </button>
            </div>
          )}
        </div>

        <div className="admin-form-group">
          <label>Product Tag</label>
          <input
            type="text"
            name="tag"
            value={formData.tag}
            onChange={handleChange}
            placeholder="Example: Bestseller, New Arrival"
            maxLength={50}
          />
        </div>

        {error && (
          <p className="admin-error">{error}</p>
        )}

        {success && (
          <p className="admin-success">{success}</p>
        )}

        <div className="admin-form-actions">
          <button
            type="submit"
            className="admin-add-button"
            disabled={loading}
          >
            {loading ? "Uploading and Adding..." : "Add Product"}
          </button>

          <button
            type="button"
            className="admin-refresh-button"
            onClick={() => navigate("/admin/products")}
          >
            Cancel
          </button>
        </div>

      </form>
    </div>
  );
}

export default AddProduct;


import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./Admin.css";

const API = "http://localhost/belle-bloom-api/admin/product";
const UPLOAD_API = `${API}/upload.php`;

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

function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    price: "",
    oldPrice: "",
    image: "",
    tag: "",
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [newImagePreview, setNewImagePreview] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch existing product details
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`${API}/list.php`, {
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
          throw new Error(data.message || "Unable to load products.");
        }

        const product = (data.products || []).find(
          (item) => String(item.id) === String(id)
        );

        if (!product) {
          throw new Error("Product not found.");
        }

        setFormData({
          name: product.name || "",
          category: product.category || "",
          description: product.description || "",
          price: product.price ?? "",
          oldPrice: product.oldPrice ?? "",
          image: product.image || "",
          tag: product.tag || "",
        });

      } catch (err) {
        setError(err.message || "Unable to load product.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, navigate]);

  // Create and clean up replacement image preview
  useEffect(() => {
    if (!selectedImage) {
      setNewImagePreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(selectedImage);
    setNewImagePreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [selectedImage]);

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    setError("");
    setSuccess("");

    if (!file) {
      setSelectedImage(null);
      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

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

  // Update product
  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      let imagePath = formData.image;

      // Step 1: Upload replacement image if selected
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

      // Step 2: Update product details
      const response = await fetch(`${API}/update.php`, {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          id: Number(id),
          ...formData,
          image: imagePath,
          price: Number(formData.price),
          oldPrice:
            formData.oldPrice === ""
              ? null
              : Number(formData.oldPrice),
        }),
      });

      const data = await response.json();

      if (response.status === 401) {
        navigate("/admin/login", { replace: true });
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to update product.");
      }

      setFormData((prev) => ({
        ...prev,
        image: imagePath,
      }));

      setSelectedImage(null);

      const fileInput = document.getElementById("edit-product-image");
      if (fileInput) fileInput.value = "";

      setSuccess("Product updated successfully!");

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-loading">
        Loading product details...
      </div>
    );
  }

  if (error && !formData.name) {
    return (
      <div className="admin-products-page">
        <div className="admin-error">
          {error}
        </div>

        <button
          className="admin-refresh-button"
          onClick={() => navigate("/admin/products")}
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="admin-products-page">

      <div className="admin-products-header">
        <div>
          <h1>Edit Product</h1>
          <p>Update product details in your store.</p>
        </div>

        <button
          className="admin-refresh-button"
          onClick={() => navigate("/admin/products")}
        >
          Back to Products
        </button>
      </div>

      <form
        className="admin-product-form"
        onSubmit={handleSubmit}
      >

        <div className="admin-form-group">
          <label>Product Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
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
              min="0"
              step="0.01"
            />
          </div>
        </div>

        {/* Product Image Upload */}
        <div className="admin-form-group">
          <label>Product Image</label>

          <input
            id="edit-product-image"
            type="file"
            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
            onChange={handleImageChange}
          />

          <small>
            Select a new JPG, PNG or WEBP image. Maximum size: 5 MB.
          </small>

          <div style={{ marginTop: "15px" }}>
            <p>
              {selectedImage
                ? "New Image Preview:"
                : "Current Product Image:"}
            </p>

            {(newImagePreview || getImageUrl(formData.image)) && (
              <img
                src={newImagePreview || getImageUrl(formData.image)}
                alt="Product preview"
                style={{
                  width: "160px",
                  height: "160px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  border: "1px solid #ddd",
                }}
              />
            )}
          </div>

          {selectedImage && (
            <button
              type="button"
              className="admin-refresh-button"
              style={{ marginTop: "10px" }}
              onClick={() => {
                setSelectedImage(null);
                const fileInput = document.getElementById(
                  "edit-product-image"
                );
                if (fileInput) fileInput.value = "";
              }}
            >
              Cancel Image Replacement
            </button>
          )}
        </div>

        <div className="admin-form-group">
          <label>Product Tag</label>
          <input
            type="text"
            name="tag"
            value={formData.tag}
            onChange={handleChange}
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
            disabled={saving}
          >
            {saving ? "Uploading and Saving..." : "Update Product"}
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

export default EditProduct;

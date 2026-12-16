
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useCart } from "../Cart/CartContext";
import "./Product.css";

const API_BASE_URL = "http://localhost/belle-bloom-api";
const API_URL = `${API_BASE_URL}/products/index.php`;

const getProductImageUrl = (image) => {
  if (!image) return "";

  const cleanImage = image.trim();

  if (/^https?:\/\//i.test(cleanImage)) {
    return cleanImage;
  }

  const imagePath = cleanImage.replace(/^\/+/, "");

  if (imagePath.startsWith("uploads/")) {
    return `${API_BASE_URL}/${imagePath}`;
  }

  return `/${imagePath}`;
};

const categories = [
  "All",
  "Skincare",
  "Makeup",
  "Accessories",
  "Fragrances",
];

function Products() {
  // Products from MySQL
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Filters and sorting
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  // Product view selector
  const [viewMode, setViewMode] = useState("auto");

  // Cart and animations
  const [addedProduct, setAddedProduct] = useState(null);
  const [flyingItems, setFlyingItems] = useState([]);

  // Product details popup
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Live search suggestions
  const [showProductSuggestions, setShowProductSuggestions] =
    useState(false);

  const animationId = useRef(0);

  const [searchParams, setSearchParams] = useSearchParams();

  const { addToCart, cartCount } = useCart();

  // Read search query from URL
  useEffect(() => {
    const searchQuery = searchParams.get("search") || "";

    setSearch(searchQuery);
    setSelectedCategory("All");
  }, [searchParams]);

  // Fetch products from PHP and MySQL
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to connect to the products API.");
        }

        const data = await response.json();

        if (!data.success || !Array.isArray(data.products)) {
          throw new Error("Unable to load products.");
        }

        const formattedProducts = data.products.map((product) => ({
          ...product,
          price: Number(product.price),
          oldPrice:
            product.oldPrice !== null && product.oldPrice !== ""
              ? Number(product.oldPrice)
              : null,
        }));

        setProducts(formattedProducts);
      } catch (err) {
        console.error("Products API Error:", err);
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Open product selected from Header search
  useEffect(() => {
    const productId = searchParams.get("product");

    if (!productId || products.length === 0) return;

    const product = products.find(
      (item) => String(item.id) === String(productId)
    );

    if (product) {
      setSelectedProduct(product);
      setShowProductSuggestions(false);

      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete("product");

      setSearchParams(nextParams, { replace: true });
    }
  }, [products, searchParams, setSearchParams]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        product.name.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText) ||
        (product.description || "").toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [products, selectedCategory, search, sort]);

  // Live search suggestions
  const productSuggestions = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return [];

    return products
      .filter((product) =>
        [
          product.name,
          product.category,
          product.description || "",
        ].some((value) =>
          String(value).toLowerCase().includes(query)
        )
      )
      .slice(0, 5);
  }, [products, search]);

  // Select a suggested product
  const handleSuggestionClick = (product) => {
    setSelectedProduct(product);
    setSearch(product.name);
    setSelectedCategory("All");
    setShowProductSuggestions(false);

    setSearchParams({
      search: product.name,
    });
  };

  // Clear filters
  const handleClearFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setSort("default");
    setShowProductSuggestions(false);
    setSearchParams({});
  };

  // Add to cart with flying animation
  const handleAddToCart = (product, event) => {
    addToCart(product);
    setAddedProduct(product.id);

    const imageElement = event.currentTarget
      .closest(".product-card")
      ?.querySelector(".product-image");

    const cartElement =
      document.querySelector(".header-cart") ||
      document.querySelector(".cart-counter");

    if (imageElement && cartElement) {
      const imageRect = imageElement.getBoundingClientRect();
      const cartRect = cartElement.getBoundingClientRect();

      const startX = imageRect.left + imageRect.width / 2;
      const startY = imageRect.top + imageRect.height / 2;

      const endX = cartRect.left + cartRect.width / 2;
      const endY = cartRect.top + cartRect.height / 2;

      const newItem = {
        id: ++animationId.current,
        image: product.image,
        startX,
        startY,
        moveX: endX - startX,
        moveY: endY - startY,
      };

      setFlyingItems((items) => [...items, newItem]);

      setTimeout(() => {
        setFlyingItems((items) =>
          items.filter((item) => item.id !== newItem.id)
        );
      }, 850);
    }

    setTimeout(() => {
      setAddedProduct(null);
    }, 1500);
  };

  return (
    <main className="products-page">

      {/* Flying Product Animation */}
      {flyingItems.map((item) => (
        <img
          key={item.id}
          src={getProductImageUrl(item.image)}
          alt=""
          className="flying-product"
          style={{
            left: `${item.startX}px`,
            top: `${item.startY}px`,
            "--fly-x": `${item.moveX}px`,
            "--fly-y": `${item.moveY}px`,
          }}
        />
      ))}

      {/* Page Banner */}
      <section className="products-banner">
        <div className="products-banner-content" data-aos="fade-up">
          <span className="products-eyebrow">
            BELLE & BLOOM COLLECTION
          </span>

          <h1>Find Your Everyday Glow</h1>

          <p>
            Explore beauty, skincare and accessories that make
            every day feel a little more special.
          </p>

          <Link to="/" className="products-home-link">
            Back to Home
          </Link>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section">

        <div className="products-heading" data-aos="fade-up">
          <span className="products-eyebrow">
            CURATED JUST FOR YOU
          </span>

          <h2>Our Products</h2>

          <p>Discover something beautiful for yourself.</p>
        </div>

        {/* Toolbar */}
        <div className="products-toolbar">

          <Link to="/cart" className="cart-counter">
            <span>Shopping Bag ♡</span>
            <strong>{cartCount}</strong>
          </Link>

          {/* Live Product Search */}
          <div className="product-search-container">
            <input
              type="text"
              className="product-search"
              placeholder="Search products..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setShowProductSuggestions(true);
              }}
              onFocus={() => setShowProductSuggestions(true)}
              onBlur={() => setShowProductSuggestions(false)}
              aria-label="Search products"
            />

            {showProductSuggestions && search.trim() && (
              <div className="product-search-suggestions">
                {productSuggestions.length > 0 ? (
                  productSuggestions.map((product) => (
                    <button
                      type="button"
                      className="product-suggestion-item"
                      key={product.id}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => handleSuggestionClick(product)}
                    >
                      <img
                        src={getProductImageUrl(product.image)}
                        alt={product.name}
                      />

                      <span className="product-suggestion-details">
                        <strong>{product.name}</strong>
                        <small>{product.category}</small>
                        <b>
                          ₹{product.price.toLocaleString("en-IN")}
                        </b>
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="product-no-suggestions">
                    No matching products found.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Sorting */}
          <select
            className="product-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>

          {/* Product View Selector */}
          <div className="product-view-selector">
            <label htmlFor="product-view">View:</label>

            <select
              id="product-view"
              className="product-view-select"
              value={viewMode}
              onChange={(e) => setViewMode(e.target.value)}
            >
              <option value="auto">Responsive Grid</option>
              <option value="grid-2">2 Columns</option>
              <option value="grid-3">3 Columns</option>
              <option value="grid-4">4 Columns</option>
              <option value="list">List View</option>
            </select>
          </div>
        </div>

        {/* Search Results Count */}
        {!loading && !error && search.trim() && (
          <p className="product-search-result">
            {filteredProducts.length} product(s) found for "{search}"
          </p>
        )}

        {/* Category Filters */}
        <div className="product-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category
                  ? "category-btn active"
                  : "category-btn"
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className={`product-grid product-grid-${viewMode}`}>

          {loading ? (
            <p>Loading products...</p>
          ) : error ? (
            <div className="no-products">
              <h3>Unable to Load Products</h3>
              <p>{error}</p>

              <button onClick={() => window.location.reload()}>
                Try Again
              </button>
            </div>
          ) : filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => (
              <article
                className="product-card"
                key={product.id}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="product-image-wrapper">
                  <img
                    src={getProductImageUrl(product.image)}
                    alt={product.name}
                    className="product-image"
                  />

                  {product.tag && (
                    <span className="product-tag">
                      {product.tag}
                    </span>
                  )}
                </div>

                <div className="product-info">

                  <span className="product-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <p className="product-description">
                    {product.description}
                  </p>

                  <button
                    type="button"
                    className="view-details-btn"
                    onClick={() => setSelectedProduct(product)}
                  >
                    View Details
                  </button>

                  <div className="product-price">
                    <strong>₹{product.price}</strong>

                    {product.oldPrice !== null && (
                      <del>₹{product.oldPrice}</del>
                    )}
                  </div>

                  <button
                    className="add-cart-btn"
                    onClick={(event) =>
                      handleAddToCart(product, event)
                    }
                  >
                    {addedProduct === product.id
                      ? "Added to Bag ✓"
                      : "Add to Bag +"}
                  </button>

                </div>
              </article>
            ))
          ) : (
            <div className="no-products">
              <h3>No products found</h3>

              <p>
                Try another search or select a different category.
              </p>

              <button onClick={handleClearFilters}>
                Clear Filters
              </button>
            </div>
          )}

        </div>
      </section>

      {/* Product Details Popup */}
      {selectedProduct && (
        <div
          className="product-modal-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="product-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
            >
              &times;
            </button>

            <div className="product-modal-image">
              <img
                src={getProductImageUrl(selectedProduct.image)}
                alt={selectedProduct.name}
              />
            </div>

            <div className="product-modal-info">
              <span className="product-category">
                {selectedProduct.category}
              </span>

              <h2>{selectedProduct.name}</h2>

              <p>{selectedProduct.description}</p>

              <div className="product-price">
                <strong>₹{selectedProduct.price}</strong>

                {selectedProduct.oldPrice !== null && (
                  <del>₹{selectedProduct.oldPrice}</del>
                )}
              </div>

              <button
                className="add-cart-btn"
                onClick={(event) => {
                  handleAddToCart(selectedProduct, event);
                  setSelectedProduct(null);
                }}
              >
                Add to Bag +
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Promotional Section */}
      <section className="products-promo" data-aos="fade-up">
        <div>
          <span>A LITTLE SOMETHING SPECIAL</span>

          <h2>Beauty Begins With You.</h2>

          <p>
            Celebrate your own style with the Belle & Bloom collection.
          </p>
        </div>

        <Link to="/contact" className="promo-btn">
          Get in Touch
        </Link>
      </section>

    </main>
  );
}

export default Products;

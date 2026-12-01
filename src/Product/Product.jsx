import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./Products.css";

const products = [
  {
    id: 1,
    name: "Hydrating Face Serum",
    category: "Skincare",
    price: 599,
    oldPrice: 799,
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
    description: "A lightweight serum for fresh, hydrated skin.",
    tag: "Bestseller",
  },
  {
    id: 2,
    name: "Rose Glow Moisturizer",
    category: "Skincare",
    price: 449,
    oldPrice: 599,
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600",
    description: "Daily moisture for soft and glowing skin.",
    tag: "Popular",
  },
  {
    id: 3,
    name: "Luxury Lipstick",
    category: "Makeup",
    price: 399,
    oldPrice: 499,
    image:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600",
    description: "Rich colour with a smooth, creamy finish.",
    tag: "New",
  },
  {
    id: 4,
    name: "Everyday Makeup Kit",
    category: "Makeup",
    price: 899,
    oldPrice: 1099,
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
    description: "Your everyday essentials in one beautiful kit.",
    tag: "Bestseller",
  },
  {
    id: 5,
    name: "Elegant Gold Earrings",
    category: "Accessories",
    price: 499,
    oldPrice: 699,
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600",
    description: "Minimal earrings for every occasion.",
    tag: "Trending",
  },
  {
    id: 6,
    name: "Classic Handbag",
    category: "Accessories",
    price: 1299,
    oldPrice: 1599,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    description: "A timeless accessory for your everyday style.",
    tag: "Popular",
  },
  {
    id: 7,
    name: "Floral Perfume",
    category: "Fragrances",
    price: 749,
    oldPrice: 899,
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600",
    description: "A soft floral fragrance that stays with you.",
    tag: "New",
  },
  {
    id: 8,
    name: "Luxury Perfume Set",
    category: "Fragrances",
    price: 1499,
    oldPrice: 1799,
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600",
    description: "A beautiful fragrance collection for gifting.",
    tag: "Exclusive",
  },
];

const categories = [
  "All",
  "Skincare",
  "Makeup",
  "Accessories",
  "Fragrances",
];

function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [cartCount, setCartCount] = useState(0);
  const [addedProduct, setAddedProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase());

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
  }, [selectedCategory, search, sort]);

  const addToCart = (product) => {
    setCartCount((count) => count + 1);
    setAddedProduct(product.id);

    setTimeout(() => {
      setAddedProduct(null);
    }, 1500);
  };

  return (
    <main className="products-page">
      {/* Page Banner */}
      <section className="products-banner">
        <div className="products-banner-content">
          <span className="products-eyebrow">BELLE & BLOOM COLLECTION</span>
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
        <div className="products-heading">
          <span className="products-eyebrow">CURATED JUST FOR YOU</span>
          <h2>Our Products</h2>
          <p>Discover something beautiful for yourself.</p>
        </div>

        {/* Cart Counter */}
        <div className="products-toolbar">
          <div className="cart-counter">
            <span>Shopping Bag</span>
            <strong>{cartCount}</strong>
          </div>

          <input
            type="text"
            className="product-search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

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
        </div>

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
        <div className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrapper">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                  />
                  <span className="product-tag">{product.tag}</span>
                </div>

                <div className="product-info">
                  <span className="product-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>
                  <p className="product-description">
                    {product.description}
                  </p>

                  <div className="product-price">
                    <strong>₹{product.price}</strong>
                    <del>₹{product.oldPrice}</del>
                  </div>

                  <button
                    className="add-cart-btn"
                    onClick={() => addToCart(product)}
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
              <p>Try another search or select a different category.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Promotional Section */}
      <section className="products-promo">
        <div>
          <span> A LITTLE SOMETHING SPECIAL </span>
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
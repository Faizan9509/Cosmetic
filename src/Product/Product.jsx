
import React, { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../Cart/CartContext";
import "./Product.css";

const products = [
  {
    id: 1,
    name: "Hydrating Face Serum",
    category: "Skincare",
    price: 599,
    oldPrice: 799,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
    description: "A lightweight serum for fresh, hydrated skin.",
    tag: "Bestseller",
  },
  {
    id: 2,
    name: "Rose Glow Moisturizer",
    category: "Skincare",
    price: 449,
    oldPrice: 599,
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600",
    description: "Daily moisture for soft and glowing skin.",
    tag: "Popular",
  },
  {
    id: 3,
    name: "Luxury Lipstick",
    category: "Makeup",
    price: 399,
    oldPrice: 499,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600",
    description: "Rich colour with a smooth, creamy finish.",
    tag: "New",
  },
  {
    id: 4,
    name: "Everyday Makeup Kit",
    category: "Makeup",
    price: 899,
    oldPrice: 1099,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
    description: "Your everyday essentials in one beautiful kit.",
    tag: "Bestseller",
  },
  {
    id: 5,
    name: "Elegant Gold Earrings",
    category: "Accessories",
    price: 499,
    oldPrice: 699,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600",
    description: "Minimal earrings for every occasion.",
    tag: "Trending",
  },
  {
    id: 6,
    name: "Classic Handbag",
    category: "Accessories",
    price: 1299,
    oldPrice: 1599,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    description: "A timeless accessory for your everyday style.",
    tag: "Popular",
  },
  {
    id: 7,
    name: "Floral Perfume",
    category: "Fragrances",
    price: 749,
    oldPrice: 899,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600",
    description: "A soft floral fragrance that stays with you.",
    tag: "New",
  },
  {
    id: 8,
    name: "Luxury Perfume Set",
    category: "Fragrances",
    price: 1499,
    oldPrice: 1799,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600",
    description: "A beautiful fragrance collection for gifting.",
    tag: "Exclusive",
  },
  {
    id: 9,
    name: "Bleu de Chanel Eau de Parfum",
    category: "Fragrances",
    price: 2499,
    oldPrice: 3999,
    image: "frag.jpg",
    description: "A beautiful fragrance collection for gifting.",
    tag: "Popular",
  },
  {
    id: 10,
    name: "Makeup Kit",
    category: "Makeup",
    price: 3499,
    oldPrice: 4999,
    image: "pr1.jpg",
    description: "A complete makeup kit for everyday use.",
    tag: "Bestseller",
  },
  {
    id: 11,
    name: "C-prime serum",
    category: "Skincare",
    price: 1499,
    oldPrice: 1999,
    image: "pr2.jpg",
    description: "A powerful serum for radiant skin.",
    tag: "Popular",
  },
  {
    id: 12,
    name: "Makeup Kit",
    category: "Makeup",
    price: 2499,
    oldPrice: 3999,
    image: "pr3.jpg",
    description: "A complete makeup kit for everyday use.",
    tag: "Popular",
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
  const [addedProduct, setAddedProduct] = useState(null);
  const [flyingItems, setFlyingItems] = useState([]);

  const animationId = useRef(0);

  // Shared cart
  const { addToCart, cartCount } = useCart();

  // Filter and sort products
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
          src={item.image}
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
        <div
          className="products-banner-content"
          data-aos="fade-up"
        >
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

        {/* Cart Counter and Toolbar */}
        <div className="products-toolbar">

          <Link to="/cart" className="cart-counter">
            <span>Shopping Bag ♡</span>
            <strong>{cartCount}</strong>
          </Link>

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
            filteredProducts.map((product, index) => (
              <article
                className="product-card"
                key={product.id}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="product-image-wrapper">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                  />

                  <span className="product-tag">
                    {product.tag}
                  </span>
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

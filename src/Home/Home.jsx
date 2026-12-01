
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const categories = [
  {
    name: "Skincare",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
  },
  {
    name: "Makeup",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600",
  },
  {
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600",
  },
  {
    name: "Fragrances",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600",
  },
];

const products = [
  {
    id: 1,
    name: "Glow Face Serum",
    category: "Skincare",
    price: 599,
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600",
    tag: "Bestseller",
  },
  {
    id: 2,
    name: "Luxury Lipstick",
    category: "Makeup",
    price: 399,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600",
    tag: "Popular",
  },
  {
    id: 3,
    name: "Elegant Earrings",
    category: "Accessories",
    price: 799,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600",
    tag: "New",
  },
  {
    id: 4,
    name: "Bloom Perfume",
    category: "Fragrances",
    price: 999,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600",
    tag: "Trending",
  },
];

function Home() {
  const [cartCount, setCartCount] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === activeCategory
        );

  return (
    <main className="home-page">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content" data-aos="fade-right">
          <span className="hero-label">
            BEAUTY • STYLE • ELEGANCE
          </span>

          <h1>
            Discover Your
            <span> Natural Glow</span>
          </h1>

          <p>
            Explore a beautiful collection of cosmetics and
            accessories designed to make every moment special.
          </p>

          <div className="hero-buttons">
            <Link to="/products" className="primary-btn">
              Shop Collection →
            </Link>

            <Link to="/about" className="secondary-btn">
              Discover More
            </Link>
          </div>

          <div className="hero-note">
            ✨ A little beauty, a lot of confidence.
          </div>
        </div>

        <div className="hero-image" data-aos="zoom-in" data-aos-delay="200">
          <img
            src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1000"
            alt="Beauty and cosmetics collection"
          />

          <div className="hero-image-label">
            <span>THE BEAUTY EDIT</span>
            <strong>Feel Beautiful. Be You.</strong>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="section-heading" data-aos="fade-up">
          <span>EXPLORE OUR COLLECTION</span>
          <h2>Shop By Category</h2>
          <p>Find something beautiful for every version of you.</p>
        </div>

        <div className="category-grid">
          {categories.map((category, index) => (
            <Link
              to="/products"
              className="category-card"
              key={category.name}
              data-aos="fade-up"
              data-aos-delay={index * 120}
            >
              <img src={category.image} alt={category.name} />

              <div className="category-overlay">
                <h3>{category.name}</h3>
                <span>Explore Collection →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="section-heading" data-aos="fade-up">
          <span>HANDPICKED FOR YOU</span>
          <h2>Our Favourite Finds</h2>
          <p>Discover the products everyone is loving.</p>
        </div>

        <div className="filter-buttons" data-aos="fade-up">
          {["All", "Skincare", "Makeup", "Accessories", "Fragrances"].map(
            (category) => (
              <button
                key={category}
                className={
                  activeCategory === category ? "filter active" : "filter"
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            )
          )}
        </div>

        <div className="product-grid">
          {filteredProducts.map((product, index) => (
            <div
              className="product-card"
              key={product.id}
              data-aos="fade-up"
              data-aos-delay={index * 120}
            >
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span className="product-tag">{product.tag}</span>
              </div>

              <div className="product-info">
                <span className="product-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <div className="product-bottom">
                  <strong>₹{product.price}</strong>

                  <button
                    onClick={() => setCartCount((count) => count + 1)}
                  >
                    + Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="view-all" data-aos="zoom-in">
          <Link to="/products" className="primary-btn">
            View All Products →
          </Link>
        </div>

        <p className="cart-message" data-aos="fade-up">
          Your shopping selections: {cartCount}
        </p>
      </section>

      {/* Promotional Section */}
      <section className="promo-section">
        <div className="promo-content" data-aos="fade-right">
          <span>A LITTLE SOMETHING SPECIAL</span>
          <h2>Beauty Begins With You.</h2>
          <p>
            Celebrate your unique style with our carefully
            selected cosmetics and accessories.
          </p>

          <Link to="/products" className="promo-btn">
            Explore Now →
          </Link>
        </div>

        <div className="promo-image" data-aos="fade-left">
          <img
            src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800"
            alt="Beauty skincare products"
          />
        </div>
      </section>

      {/* Brand Promise */}
      <section className="promise-section">
        <div data-aos="fade-up" data-aos-delay="0">
          <span>✿</span>
          <h3>Beauty & Care</h3>
          <p>Thoughtfully selected products.</p>
        </div>

        <div data-aos="fade-up" data-aos-delay="150">
          <span>♡</span>
          <h3>Style For Everyone</h3>
          <p>Find your own unique style.</p>
        </div>

        <div data-aos="fade-up" data-aos-delay="300">
          <span>✧</span>
          <h3>Made To Shine</h3>
          <p>Feel confident every day.</p>
        </div>
      </section>

    </main>
  );
}

export default Home;


import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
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
    image: "acc.jpg",
  },
  {
    name: "Fragrances",
    image: "frag.jpg",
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

// Hero slider images
const heroImages = [
  {
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1000",
    title: "Feel Beautiful. Be You.",
    label: "THE BEAUTY EDIT",
  },
  {
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=1000",
    title: "Glow Every Day.",
    label: "THE SKINCARE EDIT",
  },
  {
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1000",
    title: "Style Your Beauty.",
    label: "THE MAKEUP EDIT",
  },
  {
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=1000",
    title: "Elegance In Every Detail.",
    label: "THE FRAGRANCE EDIT",
  },
];

function Home() {
  const navigate = useNavigate();

  const [cartCount, setCartCount] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentImage, setCurrentImage] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const featuredRef = useRef(null);

  // Change hero image automatically every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Filter featured products by category and search term
  const filteredProducts = products.filter((product) => {
    const search = searchTerm.trim().toLowerCase();

    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  // Search all products from the Products page
  const handleSearchSubmit = (event) => {
    event.preventDefault();

    const query = searchTerm.trim();

    if (query) {
      navigate(`/products?search=${encodeURIComponent(query)}`);
    } else {
      navigate("/products");
    }
  };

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

        {/* Automatic Hero Image Slider */}
        <div className="hero-image" data-aos="zoom-in" data-aos-delay="200">

          <img
            key={currentImage}
            src={heroImages[currentImage].image}
            alt="Beauty and cosmetics collection"
            className="hero-slider-image"
          />

          <div className="hero-image-label">
            <span>{heroImages[currentImage].label}</span>
            <strong>{heroImages[currentImage].title}</strong>
          </div>

          {/* Slider Navigation Dots */}
          <div className="hero-dots">
            {heroImages.map((item, index) => (
              <button
                key={index}
                className={
                  currentImage === index
                    ? "hero-dot active"
                    : "hero-dot"
                }
                onClick={() => setCurrentImage(index)}
                aria-label={`Show image ${index + 1}`}
              />
            ))}
          </div>

        </div>
      </section>

      {/* Home Search Section */}
      <section className="home-search-section" data-aos="fade-up">
        <div className="home-search-content">

          <span>FIND YOUR FAVOURITE</span>

          <h2>What Are You Looking For?</h2>

          <p>
            Discover something beautiful from our collection.
          </p>

          <form
            className="home-search-bar"
            onSubmit={handleSearchSubmit}
          >
            <span className="search-icon">⌕</span>

            <input
              type="text"
              placeholder="Search your favourite products..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setActiveCategory("All");
              }}
              aria-label="Search products"
            />

            {searchTerm && (
              <button
                type="button"
                className="clear-search"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}

            <button type="submit" className="home-search-button">
              Search
            </button>
          </form>

          {searchTerm.trim() && (
            <p className="search-feedback" aria-live="polite">
              Press Search to explore matching products from our full collection.
            </p>
          )}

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
      <section className="featured-section" ref={featuredRef}>

        <div className="section-heading" data-aos="fade-up">
          <span>HANDPICKED FOR YOU</span>
          <h2>Our Favourite Finds</h2>
          <p>Discover the products everyone is loving.</p>
        </div>

        {/* Category Filter Buttons */}
        <div className="filter-buttons" data-aos="fade-up">
          {["All", "Skincare", "Makeup", "Accessories", "Fragrances"].map(
            (category) => (
              <button
                key={category}
                className={
                  activeCategory === category ? "filter active" : "filter"
                }
                onClick={() => {
                  setActiveCategory(category);
                  setSearchTerm("");
                }}
              >
                {category}
              </button>
            )
          )}
        </div>

        {/* Filtered Product Grid */}
        {filteredProducts.length > 0 ? (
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
        ) : (
          <p className="no-search-results">
            No products found. Try another search.
          </p>
        )}

        <div className="view-all" data-aos="zoom-in">
          <Link to="/products" className="primary-btn">
            View All Products →
          </Link>
        </div>

        <p className="cart-message" data-aos="fade-up">
          Your shopping selections: {cartCount}
        </p>

      </section>

      {/* Customer Testimonials */}
      <section className="home-testimonials">

        <div className="section-heading" data-aos="fade-up">
          <span>LOVE FROM OUR CUSTOMERS</span>
          <h2>What Our Customers Say</h2>
          <p>Real experiences, beautiful smiles, and happy customers.</p>
        </div>

        <div className="home-testimonial-grid">

          <div className="home-testimonial-card" data-aos="fade-up">
            <div className="testimonial-stars">★★★★★</div>
            <div className="testimonial-quote">“</div>

            <p>
              I absolutely love the quality of the products!
              Everything feels premium and beautiful.
              Definitely shopping again!
            </p>

            <div className="testimonial-customer">
              <div className="testimonial-avatar">AP</div>
              <div>
                <h3>Ayesha Patel</h3>
                <span>Verified Customer</span>
              </div>
            </div>
          </div>

          <div
            className="home-testimonial-card"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            <div className="testimonial-stars">★★★★★</div>
            <div className="testimonial-quote">“</div>

            <p>
              Belle & Bloom has become my favourite place
              for beauty and accessories. The collection
              is elegant and stylish.
            </p>

            <div className="testimonial-customer">
              <div className="testimonial-avatar">RS</div>
              <div>
                <h3>Riya Shah</h3>
                <span>Verified Customer</span>
              </div>
            </div>
          </div>

          <div
            className="home-testimonial-card"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <div className="testimonial-stars">★★★★★</div>
            <div className="testimonial-quote">“</div>

            <p>
              Beautiful products and a lovely shopping
              experience. I really appreciate the quality
              and attention to detail.
            </p>

            <div className="testimonial-customer">
              <div className="testimonial-avatar">AM</div>
              <div>
                <h3>Ananya Mehta</h3>
                <span>Verified Customer</span>
              </div>
            </div>
          </div>

        </div>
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

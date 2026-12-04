
import React from "react";
import "./Testimonials.css";

const reviews = [
  {
    name: "Ayesha Patel",
    initials: "AP",
    role: "Verified Customer",
    rating: 5,
    review:
      "I absolutely love the quality of the products! Everything feels premium, and the packaging is beautiful. Definitely shopping again!",
  },
  {
    name: "Riya Shah",
    initials: "RS",
    role: "Verified Customer",
    rating: 5,
    review:
      "Belle & Bloom has become my favourite place for beauty and accessories. The collection is elegant, stylish, and affordable.",
  },
  {
    name: "Ananya Mehta",
    initials: "AM",
    role: "Verified Customer",
    rating: 4,
    review:
      "Beautiful products and a lovely shopping experience. I really appreciate the attention to detail and product quality.",
  },
];

function Testimonials() {
  return (
    <div className="testimonials-page">
      <section className="testimonials-hero"  data-aos="fade-down">
        <span className="section-label">CUSTOMER STORIES</span>
        <h1>Words From Our Customers</h1>
        <p>
          Your happiness inspires everything we do. Discover what our
          lovely customers say about Belle & Bloom.
        </p>
      </section>

      <section className="reviews-section">
        <div className="reviews-heading" data-aos="fade-up">
          <span className="section-label">KIND WORDS</span>
          <h2>Love That Speaks</h2>
          <p>Real experiences from our beauty-loving community.</p>
        </div>

        <div className="reviews-grid">
          {reviews.map((item, index) => (
            <div
              className="review-card"
              key={index}
               data-aos="fade-up"
                data-aos-delay={index * 200}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="review-stars">
                {"★".repeat(item.rating)}
                <span>{"★".repeat(5 - item.rating)}</span>
              </div>

              <div className="quote-mark">“</div>

              <p className="review-text">{item.review}</p>

              <div className="review-customer">
                <div className="customer-avatar">{item.initials}</div>
                <div>
                  <h3>{item.name}</h3>
                  <span>{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="testimonial-cta" data-aos="zoom-in">
        <h2>Your Story Could Be Here Too!</h2>
        <p>Explore our collection and find something you love.</p>
        <a href="/products" className="testimonial-btn">
          Explore Products
        </a>
      </section>
    </div>
  );
}

export default Testimonials;

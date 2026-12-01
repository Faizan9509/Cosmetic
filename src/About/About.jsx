import React from "react";
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <main className="about-page">

      {/* Full Width Brand Banner */}
      <section className="about-banner">
        <div className="about-banner-content">
          <span>THE STORY OF BELLE & BLOOM</span>
          <h1>More Than Beauty.<br />A Feeling.</h1>
          <p>Discover the inspiration behind our world of beauty and style.</p>
          <div className="banner-line"></div>
          <small>EST. WITH LOVE · BEAUTY · ELEGANCE</small>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="story-number">01</div>

        <div className="story-heading">
          <span>OUR BEGINNING</span>
          <h2>A Beautiful Story<br />
            <i>Starts With You.</i>
          </h2>
        </div>

        <div className="story-content">
          <p className="story-lead">
            Every little detail has the power to make
            someone feel beautiful.
          </p>

          <p>
            Belle & Bloom was imagined as a destination
            for people who love expressing themselves
            through beauty, fashion and personal style.
          </p>

          <p>
            We bring together cosmetics and accessories
            in one beautiful collection, making it easier
            to discover pieces that complement your
            personality and everyday lifestyle.
          </p>

          <Link to="/products" className="story-link">
            Explore Our World →
          </Link>
        </div>
      </section>

      {/* Image Gallery Strip */}
      <section className="about-gallery">
        <div className="gallery-item gallery-large">
          <img
            src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900"
            alt="Skincare collection"
          />
          <span>THE ART OF SKINCARE</span>
        </div>

        <div className="gallery-item">
          <img
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700"
            alt="Makeup collection"
          />
          <span>EVERYDAY GLAMOUR</span>
        </div>

        <div className="gallery-item">
          <img
            src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=700"
            alt="Fashion accessories"
          />
          <span>TIMELESS ACCESSORIES</span>
        </div>
      </section>

      {/* Brand Timeline */}
      <section className="journey-section">
        <div className="journey-heading">
          <span>02 — OUR PHILOSOPHY</span>
          <h2>What Makes Us Bloom</h2>
          <p>
            A brand inspired by the little things
            that make beauty meaningful.
          </p>
        </div>

        <div className="journey-list">
          <div className="journey-item">
            <span className="journey-dot">01</span>
            <div>
              <h3>Discover</h3>
              <p>
                Explore beauty and accessories that
                inspire your personal style.
              </p>
            </div>
          </div>

          <div className="journey-item">
            <span className="journey-dot">02</span>
            <div>
              <h3>Express</h3>
              <p>
                Celebrate your individuality through
                the products you love.
              </p>
            </div>
          </div>

          <div className="journey-item">
            <span className="journey-dot">03</span>
            <div>
              <h3>Bloom</h3>
              <p>
                Feel confident, beautiful and
                comfortable in your own style.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="purpose-section">
        <div className="purpose-heading">
          <span>03 — OUR PURPOSE</span>
          <h2>What We Believe In</h2>
        </div>

        <div className="purpose-grid">
          <article className="purpose-card mission-card">
            <span className="purpose-icon">✿</span>
            <small>OUR MISSION</small>
            <h3>Inspiring Everyday Beauty</h3>
            <p>
              To create an enjoyable beauty and shopping
              experience through thoughtfully presented
              cosmetics and accessories.
            </p>
          </article>

          <article className="purpose-card vision-card">
            <span className="purpose-icon">✧</span>
            <small>OUR VISION</small>
            <h3>Beauty Without Boundaries</h3>
            <p>
              To build a welcoming beauty destination
              where everyone can explore, express and
              celebrate their unique style.
            </p>
          </article>
        </div>
      </section>

      {/* Values Section */}
      <section className="brand-values">
        <div className="values-title">
          <span>04 — THE BELLE & BLOOM PROMISE</span>
          <h2>Our Values</h2>
        </div>

        <div className="values-row">
          <div>
            <span>01</span>
            <h3>Elegance</h3>
            <p>Beauty in simplicity and thoughtful details.</p>
          </div>

          <div>
            <span>02</span>
            <h3>Individuality</h3>
            <p>Every person has their own beautiful style.</p>
          </div>

          <div>
            <span>03</span>
            <h3>Confidence</h3>
            <p>Feel good about the person you are.</p>
          </div>
        </div>
      </section>

      {/* Final Brand Message */}
      <section className="about-final">
        <span>BEAUTY · STYLE · ELEGANCE</span>
        <h2>Bloom In Your<br /><i>Own Beautiful Way.</i></h2>
        <Link to="/products">DISCOVER THE COLLECTION →</Link>
      </section>

    </main>
  );
}

export default About;
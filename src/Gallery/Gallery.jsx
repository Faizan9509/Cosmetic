import React, { useState } from "react";
import "./Gallery.css";

const galleryImages = [
  {
    id: 1,
    category: "Skincare",
    title: "The Skincare Ritual",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900",
  },
  {
    id: 2,
    category: "Makeup",
    title: "Everyday Beauty",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900",
  },
  {
    id: 3,
    category: "Accessories",
    title: "Elegant Details",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900",
  },
  {
    id: 4,
    category: "Skincare",
    title: "Natural Glow",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=900",
  },
  {
    id: 5,
    category: "Makeup",
    title: "Beauty Essentials",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900",
  },
  {
    id: 6,
    category: "Accessories",
    title: "Timeless Style",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900",
  },
  {
    id: 7,
    category: "Fragrances",
    title: "A Touch of Luxury",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=900",
  },
  {
    id: 8,
    category: "Fragrances",
    title: "Beautiful Scents",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=900",
  },
  {
    id: 9,
    category: "Fragrances",
    title: "Eau de Parfum",
    image:
      "frag.jpg",
  },
  {
   id: 10,
    category: "Makeup",
    title: "Glamorous Look",
    image:
      "pr1.jpg",
  },
  {
   id: 11,
    category: "Skincare",
    title: "Radiant Skin",
    image:
      "pr2.jpg",
  },
  {
   id: 12,
    category: "Makeup",
    title: "Bold & Beautiful",
    image:
      "pr3.jpg",
  },
  {
   id: 13,
    category: "Fragrances",
    title: "Signature Scent",
    image:
      "pr4.jpg",
  },
  {
   id: 14,
    category: "Skincare",
    title: "Nourishing Care",
    image:
      "pr5.jpg",
  },
  {
   id: 15,
    category: "Accessories",
    title: "Timeless Style",
    image:
      "pr6.jpg",
  },
];

const categories = [
  "All",
  "Skincare",
  "Makeup",
  "Accessories",
  "Fragrances",

];

function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages = galleryImages.filter((item) => {
    return (
      activeCategory === "All" ||
      item.category === activeCategory
    );
  });

  return (
    <div className="gallery-page">

      {/* Gallery Hero */}
      <section className="gallery-hero">
        <div className="gallery-hero-content">
          <span>THE BELLE & BLOOM EXPERIENCE</span>
          <h1>Our Gallery</h1>
          <p>
            A collection of beauty, elegance and little moments
            that inspire us every day.
          </p>
        </div>
      </section>

      {/* Gallery Introduction */}
      <section className="gallery-intro">
        <span className="gallery-subtitle">A WORLD OF BEAUTY</span>
        <h2>Beauty in Every Detail</h2>
        <p>
          Explore our collection of beautiful products,
          timeless accessories and everyday beauty inspiration.
        </p>
      </section>

      {/* Category Filters */}
      <section className="gallery-section">

        <div className="gallery-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "gallery-filter active"
                  : "gallery-filter"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {filteredImages.map((item) => (
            <div
              className="gallery-card"
              key={item.id}
              onClick={() => setSelectedImage(item)}
            >
              <img src={item.image} alt={item.title} />

              <div className="gallery-overlay">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <p>View Image +</p>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* Image Popup */}
      {selectedImage && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="gallery-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            &times;
          </button>

          <div
            className="gallery-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
            />
            <h3>{selectedImage.title}</h3>
            <p>{selectedImage.category}</p>
          </div>
        </div>
      )}

      {/* Bottom Banner */}
      <section className="gallery-banner">
        <span>GLOW • STYLE • SHINE</span>
        <h2>Every Detail Tells a Story.</h2>
        <p>
          Celebrate your beauty and express your own unique style
          with Belle & Bloom.
        </p>
      </section>

    </div>
  );
}

export default Gallery;
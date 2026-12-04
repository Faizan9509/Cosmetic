
import React, { useState } from "react";
import "./FAQ.css";

const questions = [
  {
    question: "What is Belle & Bloom?",
    answer:
      "Belle & Bloom is a beauty and accessories destination offering a curated collection of products to complement your everyday style.",
  },
  {
    question: "How can I place an order?",
    answer:
      "You can explore our Products page, choose your favourite items, and add them to your shopping bag.",
  },
  {
    question: "Are the products suitable for everyday use?",
    answer:
      "Our collection is selected to complement different styles and everyday routines. Please check individual product details before purchasing.",
  },
  {
    question: "How can I contact customer support?",
    answer:
      "You can reach us through the Contact page by filling out the message form or using the contact details listed there.",
  },
  {
    question: "Can I add multiple products to my bag?",
    answer:
      "Yes! You can add multiple products to your shopping bag and review your selected items on the Cart page.",
  },
  {
    question: "Where can I find your latest collections?",
    answer:
      "Visit our Products page to explore the available beauty and accessories collection.",
  },
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleQuestion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-page">
      <section className="faq-hero" data-aos="fade-down">
        <span className="section-label">WE ARE HERE TO HELP</span>
        <h1>Frequently Asked Questions</h1>
        <p>Find answers to the questions you may have about Belle & Bloom.</p>
      </section>

      <section className="faq-content">
        <div className="faq-intro" data-aos="fade-up">
          <span className="section-label">NEED TO KNOW</span>
          <h2>How Can We Help You?</h2>
          <p>
            We have gathered answers to some common questions to make
            your shopping experience easier.
          </p>
        </div>

        <div className="faq-list">
          {questions.map((item, index) => (
            <div className="faq-item" key={index}
             data-aos="fade-left"
            data-aos-delay={index * 100}>
              <button
                className="faq-question"
                onClick={() => toggleQuestion(index)}
                aria-expanded={activeIndex === index}
              >
                <span>{item.question}</span>
                <span className="faq-icon">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </button>

              {activeIndex === index && (
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="faq-bottom" data-aos="zoom-in">
        <h2>Still Have Questions?</h2>
        <p>We would love to hear from you.</p>
        <a href="/contact">Contact Us</a>
      </section>
    </div>
  );
}

export default FAQ;

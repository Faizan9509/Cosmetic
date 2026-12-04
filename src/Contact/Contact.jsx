
import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="contact-page">
      <section className="contact-hero" data-aos="fade-down">
        <span className="section-label">LET'S CONNECT</span>
        <h1>We'd Love To Hear From You</h1>
        <p>
          Have a question or need assistance? Get in touch with
          the Belle & Bloom team.
        </p>
      </section>

      <section className="contact-section">
        <div className="contact-info" data-aos="fade-right">
          <span className="section-label">GET IN TOUCH</span>
          <h2>Let's Start A Conversation</h2>
          <p>
            Whether you have a question about our products or simply
            want to say hello, our team is happy to help.
          </p>

          <div className="contact-detail">
            <div className="contact-symbol">✉</div>
            <div>
              <h3>Email</h3>
              <p>belleandbloom@gmail.com</p>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-symbol">⌖</div>
            <div>
              <h3>Location</h3>
              <p>India</p>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-symbol">♡</div>
            <div>
              <h3>Our Promise</h3>
              <p>Making your beauty and style journey special.</p>
            </div>
          </div>
        </div>

        <div className="contact-form-container" data-aos="fade-left" data-aos-delay="200">
          <h2>Send Us A Message</h2>
          <p>Fill in the details below and we'll be happy to help.</p>

          {submitted && (
            <div className="form-success">
              Thank you! Your message has been submitted in this demo.
            </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">
            <label htmlFor="contact-name">Your Name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-email">Email Address</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              placeholder="Enter subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-message">Your Message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Write your message here..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit">Send Message →</button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Contact;

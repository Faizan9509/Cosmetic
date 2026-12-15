
import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const whatsappNumber = "919104079808";

  // EmailJS Configuration
  const SERVICE_ID = "service_59x0bo6";
  const TEMPLATE_ID = "template_b4o9yjr";
  const PUBLIC_KEY = "vIekPSZ-gjOqWNvCT";

  // PHP API URL
  const API_URL =
    "http://localhost/belle-bloom-api/contact/submit.php";

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSubmitted(false);
    setError("");
    setLoading(true);

    const whatsappMessage = `
Hello Belle & Bloom!

New Contact Form Message

Name: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject}

Message:
${formData.message}
    `;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
    };

    let databaseSaved = false;

    try {
      // 1. Save contact details in MySQL through PHP
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to save your message."
        );
      }

      databaseSaved = true;

      // 2. Send email through EmailJS
      try {
        await emailjs.send(
          SERVICE_ID,
          TEMPLATE_ID,
          templateParams,
          {
            publicKey: PUBLIC_KEY,
          }
        );
      } catch (emailError) {
        console.error("EmailJS Error:", emailError);

        setError(
          "Your message was saved in our database, but email delivery failed. Please try again later."
        );

        return;
      }

      // 3. Open WhatsApp with the prepared message
      window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
      );

      // 4. Show success message
      setSubmitted(true);

      // Clear form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (err) {
      console.error("Contact Form Error:", err);

      setError(
        databaseSaved
          ? "Your message was saved, but another step failed."
          : err.message || "Unable to submit your message. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">

      {/* Contact Hero */}
     {/* <section className="contact-hero" data-aos="fade-down">
        <span className="section-label">LET'S CONNECT</span>

        <h1>We'd Love To Hear From You</h1>

        <p>
          Have a question or need assistance? Get in touch with
          the Belle & Bloom team.
        </p>
      </section>*/}

      {/* Contact Section */}
      <section className="contact-section">

        {/* CONTACT FORM - DISPLAY FIRST */}
        <div
          className="contact-form-container"
          data-aos="fade-up"
        >

          <h2>Send Us A Message</h2>

          <p>
            Fill in the details below and we'll be happy to help.
          </p>

          {/* Success Message */}
          {submitted && (
            <div className="form-success">
              Your message has been saved successfully!
              Email sent successfully. WhatsApp has opened
              with your message. Please press Send to deliver it.
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="form-error">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="contact-form"
          >

            <label htmlFor="contact-name">
              Your Name
            </label>

            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-email">
              Email Address
            </label>

            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-subject">
              Subject
            </label>

            <input
              id="contact-subject"
              type="text"
              name="subject"
              placeholder="Enter subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-message">
              Your Message
            </label>

            <textarea
              id="contact-message"
              name="message"
              placeholder="Write your message here..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button
              type="submit"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message →"}
            </button>

          </form>
        </div>

        {/* CONTACT INFORMATION - DISPLAY AFTER FORM */}
        <div className="contact-info" data-aos="fade-up">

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
              <p>patelfaizan9509@gmail.com</p>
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
              <p>
                Making your beauty and style journey special.
              </p>
            </div>
          </div>

        </div>

      </section>
    </div>
  );
}

export default Contact;

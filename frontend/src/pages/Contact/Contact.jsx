import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setStatus({ type: "error", text: "Please fill all required fields" });
      return;
    }

    // Simulated success (frontend only)
    setStatus({ type: "success", text: "Message sent successfully!" });

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setTimeout(() => setStatus(null), 3000);
  };

  return (
    <div className="contact-page">

      {/* HERO */}
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>We’re here to help you with LearnPath anytime</p>
      </div>

      {/* CONTENT */}
      <div className="contact-container">

        {/* LEFT INFO */}
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>
            Have questions, feedback, or need support? Reach out and we’ll respond as soon as possible.
          </p>

          <div className="info-box">
            <h4>📧 Email</h4>
            <p>support@learnpath.com</p>
          </div>

          <div className="info-box">
            <h4>📍 Location</h4>
            <p>India (Remote Support)</p>
          </div>

          <div className="info-box">
            <h4>⏱ Response Time</h4>
            <p>Within 24 hours</p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="contact-form-box">

          <h2>Send Message</h2>

          {status && (
            <div className={`message ${status.type}`}>
              {status.text}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject (optional)"
              value={form.subject}
              onChange={handleChange}
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={form.message}
              onChange={handleChange}
            ></textarea>

            <button type="submit">Send Message</button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;
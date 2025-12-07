import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name required";
    if (!form.email.trim()) e.email = "Email required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Invalid email";
    if (!form.message.trim()) e.message = "Message required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    // Frontend-only submission (per assignment). You can post to backend if you add an endpoint.
    console.log("Contact form:", form);
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        <div className="contact-info card">
          <h3>Contact & Support</h3>
          <p>
            Have questions, want to volunteer or need support? Send us a message — we’ll get back to
            you soon.
          </p>
          <ul className="contact-meta">
            <li><strong>Helpline:</strong> +91 12345 67890</li>
            <li><strong>Email:</strong> support@cancerhelp.org</li>
            <li><strong>Hours:</strong> Mon — Sat, 9am — 6pm</li>
          </ul>
        </div>

        <form className="contact-form card" onSubmit={handleSubmit} noValidate>
          <h3>Send a Message</h3>

          <label className="form-row">
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              aria-label="Name"
            />
            {errors.name && <small className="error">{errors.name}</small>}
          </label>

          <label className="form-row">
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Your email"
              aria-label="Email"
              type="email"
            />
            {errors.email && <small className="error">{errors.email}</small>}
          </label>

          <label className="form-row">
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows="4"
              placeholder="Message"
              aria-label="Message"
            />
            {errors.message && <small className="error">{errors.message}</small>}
          </label>

          <div className="form-actions">
            <button type="submit" className="btn primary">Send Message</button>
            {sent && <span className="sent-badge">Message sent ✅</span>}
          </div>
        </form>
      </div>
    </section>
  );
}

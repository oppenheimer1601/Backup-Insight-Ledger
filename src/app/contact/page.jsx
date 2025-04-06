"use client"; // Required for client-side interactivity

import { useState } from "react";
import Link from "next/link";
import styles from "./contact.module.css"; // Ensure CSS file exists

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Contact Us</h1>
      <p className={styles.description}>
        Have questions or feedback? Reach out to us and we’ll get back to you as soon as possible.
      </p>

      <form className={styles.contactForm} onSubmit={handleSubmit}>
        <label className={styles.label}>Your Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className={styles.input}
          placeholder="Enter your name"
        />

        <label className={styles.label}>Your Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className={styles.input}
          placeholder="Enter your email"
        />

        <label className={styles.label}>Your Message</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          className={styles.textarea}
          placeholder="Type your message..."
        />

        <button type="submit" className={styles.submitButton}>
          Send Message
        </button>
      </form>

      <div className={styles.contactInfo}>
        <p>📍 Address: KIIT University, Bhubaneswar, Odisha</p>
        <p>📞 Phone: (+91) 234-567-890</p>
        <p>✉️ Email: support@insightledger.com</p>
      </div>

      <Link href="/" className={styles.backButton}>
        ← Back to Home
      </Link>
    </div>
  );
}

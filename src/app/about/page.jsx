"use client"; // Required for client-side interactivity

import Link from "next/link";
import styles from "./about.module.css"; // Ensure CSS file exists

export default function About() {
  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>About Us</h1>
      <p className={styles.description}>
        Welcome to our platform, where we provide secure and real-time cryptocurrency portfolio management.
      </p>

      <div className={styles.section}>
        <h2>🌍 Our Mission</h2>
        <p>
          Our goal is to empower users with real-time portfolio analytics, fraud detection, and seamless wallet management to make informed financial decisions.
        </p>
      </div>

      <div className={styles.section}>
        <h2>🚀 Why Choose Us?</h2>
        <ul className={styles.list}>
          <li>🔒 Secure Wallet Integration with Binance, MetaMask, and Coinbase</li>
          <li>📊 Real-time Portfolio Analysis & Risk Scoring</li>
          <li>🤖 AI-Powered Fraud Detection & Notifications</li>
          <li>💡 User-Friendly Dashboard for Market Insights</li>
        </ul>
      </div>

      <Link href="/" className={styles.backButton}>
        ← Back to Home
      </Link>
    </div>
  );
}

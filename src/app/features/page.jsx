"use client"; // Required for client-side interactivity

import Link from "next/link";
import styles from "./styles.module.css"; // Ensure the CSS file exists

export default function Features() {
  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Features</h1>
      <p className={styles.description}>
        Explore the powerful features we offer to enhance your crypto experience.
      </p>

      <ul className={styles.featureList}>
        <li>
          <strong>🔗 Unified Wallet Management:</strong> Connect major wallets
          like Binance, MetaMask, Coinbase, and more securely.
        </li>
        <li>
          <strong>📊 Real-Time Portfolio Analytics & Dashboard:</strong> Monitor
          your portfolio with interactive charts and up-to-date information.
        </li>
        <li>
          <strong>🛡️ Advanced Fraud Detection Using ML:</strong> Every
          transaction is analyzed in real time by an ML model that assesses
          potential risk.
        </li>
        <li>
          <strong>⚠️ Risk Scoring:</strong> Transactions receive a risk score
          (0 to 1) with labels like “Safe,” “Suspicious,” or “High Risk” based
          on fraud probability.
        </li>
        <li>
          <strong>🔔 Alerts & Notifications:</strong> Get immediate alerts if a
          transaction is flagged as potentially fraudulent, ensuring enhanced
          security.
        </li>
      </ul>

      <Link href="/" className={styles.backButton}>
        ← Back to Home
      </Link>
    </div>
  );
}

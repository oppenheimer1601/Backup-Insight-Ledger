"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./portfolio-by-address.module.css";

export default function PortfolioByAddress() {
  const [walletAddress, setWalletAddress] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (walletAddress.trim() === "") {
      setError("Please enter a wallet address");
      return;
    }
    setError("");
    // Navigate to dynamic portfolio page
    router.push(`/portfolio/${walletAddress.trim()}`);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Portfolio by Address</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter wallet address (0x...)"
          value={walletAddress}
          onChange={(e) => setWalletAddress(e.target.value)}
          className={styles.input}
        />
        <button type="submit" className={styles.button}>
          View Portfolio
        </button>
      </form>
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}

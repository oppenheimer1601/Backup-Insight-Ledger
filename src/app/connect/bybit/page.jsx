"use client";

import { useState, useEffect } from "react";
import styles from "./styles.module.css"; // Import CSS module

export default function BybitConnect() {
  const [walletAvailable, setWalletAvailable] = useState(false);
  const [account, setAccount] = useState(null);
  const [buttonText, setButtonText] = useState("Connect Bybit Wallet");
  const [isButtonDisabled, setButtonDisabled] = useState(false);

  // Check if the Bybit wallet extension is installed
  useEffect(() => {
    if (typeof window !== "undefined" && window.ethereum && window.ethereum.isBybit) {
      console.log("Bybit Wallet detected");
      setWalletAvailable(true);
    } else {
      console.log("Install Bybit Wallet extension");
      setWalletAvailable(false);
    }
  }, []);

  // Function to connect to Bybit wallet
  const connectBybit = async () => {
    if (window.ethereum && window.ethereum.isBybit) {
      try {
        setButtonDisabled(true);
        const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        if (accounts && accounts.length > 0) {
          setAccount(accounts[0]);
          setButtonText("Connected");
          console.log("Connected Address:", accounts[0]);
        }
      } catch (error) {
        console.error("Connection Error:", error);
      }
      setButtonDisabled(false);
    } else {
      alert("Bybit Wallet extension not found!");
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Bybit Wallet Connection</h2>
      <p className={styles.account}>
        <strong>Account:</strong> {account ? account : "Not Connected"}
      </p>
      <button
        className={styles.button}
        onClick={connectBybit}
        disabled={isButtonDisabled}
      >
        {walletAvailable ? buttonText : "Install Bybit Wallet"}
      </button>
      
    </div>
    
  );
}


"use client";

import { useState, useEffect } from "react";

export default function BinanceConnect() {
  const [walletAddress, setWalletAddress] = useState("Not Connected");
  const [isWalletAvailable, setIsWalletAvailable] = useState(false);

  // Check for Binance Wallet availability on mount
  useEffect(() => {
    if (typeof window !== "undefined" && window.BinanceChain) {
      setIsWalletAvailable(true);
    }
  }, []);

  const connectBinanceWallet = async () => {
    if (isWalletAvailable) {
      try {
        const accounts = await window.BinanceChain.request({
          method: "eth_requestAccounts",
        });
        if (accounts && accounts.length > 0) {
          setWalletAddress(accounts[0]);
          console.log("Connected Address:", accounts[0]);
        } else {
          console.error("No accounts found.");
        }
      } catch (error) {
        console.error("Connection Error:", error);
      }
    } else {
      alert("Please install Binance Wallet extension!");
    }
  };

  const disconnectBinanceWallet = () => {
    setWalletAddress("Not Connected");
    console.log("Wallet Disconnected");
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Connect to Binance</h2>
      {!isWalletAvailable && (
        <p style={{ color: "red" }}>
          Binance Wallet extension not detected. Please install it.
        </p>
      )}
      <p>
        <strong>Wallet Address:</strong> {walletAddress}
      </p>
      <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
        <button onClick={connectBinanceWallet}>Connect Binance Wallet</button>
        <button onClick={disconnectBinanceWallet}>Disconnect Wallet</button>
      </div>
    </div>
  );
}

"use client";

import { useState, useRef } from "react";
import WalletConnect from "@walletconnect/client";
import QRCodeModal from "@walletconnect/qrcode-modal";
import styles from "./styles.module.css"; // Import CSS module

export default function BitgetWalletConnect() {
  const [selectedAddress, setSelectedAddress] = useState("");
  const [chainId, setChainId] = useState(1);
  const [connector, setConnector] = useState(null);
  const connectorRef = useRef(null);

  const connect = async () => {
    const bridge = "https://bridge.walletconnect.org";
    // Initialize WalletConnect for Bitget Wallet
    const _connector = new WalletConnect({
      bridge,
      qrcodeModal: QRCodeModal,
    });

    // If not already connected, create a new session (will trigger QR code modal)
    if (!_connector.connected) {
      await _connector.createSession();
    } else {
      // If already connected, update state with existing session info.
      const { accounts, chainId } = _connector;
      if (accounts && accounts.length > 0) {
        setSelectedAddress(accounts[0]);
      }
      setChainId(chainId);
    }

    // Save the connector instance
    setConnector(_connector);
    connectorRef.current = _connector;

    // Initialize event listeners
    initEvents(_connector);
  };

  const initEvents = (_connector) => {
    _connector.on("connect", (error, payload) => {
      if (error) throw error;
      // Get updated accounts and chainId from the payload
      const { accounts, chainId } = payload.params[0];
      setSelectedAddress(accounts[0]);
      setChainId(chainId);
      console.log("Connected Address:", accounts[0]);
    });

    _connector.on("disconnect", (error) => {
      if (error) throw error;
      // Reset state upon disconnection
      setSelectedAddress("");
      setChainId(1);
      setConnector(null);
      connectorRef.current = null;
      console.log("Wallet Disconnected");
    });
  };

  const disconnect = async () => {
    if (connectorRef.current) {
      await connectorRef.current.killSession();
      setSelectedAddress("");
      setChainId(1);
      setConnector(null);
      connectorRef.current = null;
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Bitget Wallet Connection</h1>
      <div className={styles.buttonContainer}>
        <button className={styles.button} onClick={connect} style={{ marginRight: "10px" }}>
          Connect Bitget Wallet
        </button>
        <button className={styles.button} onClick={disconnect}>
          Disconnect
        </button>
      </div>
      <p className={styles.account}>
        <strong>Address:</strong> {selectedAddress || "Not Connected"}
      </p>
      <p className={styles.account}>
        <strong>Chain ID:</strong> {chainId}
      </p>
    </div>
  );
}

"use client";

import { useEffect, useState, useRef } from "react";
import MetaMaskOnboarding from "@metamask/onboarding";
import styles from "./styles.module.css"; 

const forwarderOrigin = "http://localhost:3000";

export default function MetamaskConnect() {
  const [buttonText, setButtonText] = useState("Connect MetaMask");
  const [isButtonDisabled, setButtonDisabled] = useState(false);
  const [account, setAccount] = useState(null);
  const onboardingRef = useRef(null);

  const isMetaMaskInstalled = () =>
    Boolean(window.ethereum && window.ethereum.isMetaMask);

  useEffect(() => {
    if (!onboardingRef.current) {
      onboardingRef.current = new MetaMaskOnboarding({ forwarderOrigin });
    }
    if (!isMetaMaskInstalled()) {
      setButtonText("Install MetaMask");
    } else {
      setButtonText("Connect MetaMask");
    }
  }, []);

  const handleConnectClick = async () => {
    if (!isMetaMaskInstalled()) {
      onboardingRef.current.startOnboarding();
    } else {
      setButtonDisabled(true);
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        if (accounts && accounts.length > 0) {
          setAccount(accounts[0]);
          setButtonText("Connected");
          console.log("Connected account:", accounts[0]);
        }
      } catch (error) {
        console.error("Error connecting to MetaMask:", error);
        setButtonText("Connect MetaMask");
      }
      setButtonDisabled(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>MetaMask Connection</h2>
      <p className={styles.account}>
        <strong>Account:</strong> {account ? account : "Not connected"}
      </p>
      <button
        className={styles.button}
        onClick={handleConnectClick}
        disabled={isButtonDisabled}
      >
        {buttonText}
      </button>
    </div>
  );
}

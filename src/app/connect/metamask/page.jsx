"use client";

import { useEffect, useState, useRef } from "react";
import MetaMaskOnboarding from "@metamask/onboarding";

const forwarderOrigin = "http://localhost:3000";

export default function MetamaskConnect() {
  const [buttonText, setButtonText] = useState("Connect MetaMask");
  const [isButtonDisabled, setButtonDisabled] = useState(false);
  const [account, setAccount] = useState(null);
  const onboardingRef = useRef(null);

  // Helper to determine if MetaMask is installed
  const isMetaMaskInstalled = () =>
    Boolean(window.ethereum && window.ethereum.isMetaMask);

  useEffect(() => {
    // Initialize the MetaMaskOnboarding instance once
    if (!onboardingRef.current) {
      onboardingRef.current = new MetaMaskOnboarding({ forwarderOrigin });
    }
    // Update button text based on installation status
    if (!isMetaMaskInstalled()) {
      setButtonText("Install MetaMask");
    } else {
      setButtonText("Connect MetaMask");
    }
  }, []);

  const handleConnectClick = async () => {
    if (!isMetaMaskInstalled()) {
      // If MetaMask is not installed, begin onboarding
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
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>MetaMask Connection</h2>
      <p>
        <strong>Account:</strong> {account ? account : "Not connected"}
      </p>
      <button onClick={handleConnectClick} disabled={isButtonDisabled}>
        {buttonText}
      </button>
    </div>
  );
}

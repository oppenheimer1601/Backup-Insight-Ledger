
import React from "react";

// ---------- Existing Blockchain Data Fetching ----------

async function getWalletData(address) {
  const host = process.env.NEXT_PUBLIC_HOST_URL || "";
  
  async function fetchData(url) {
    const res = await fetch(url, { cache: "no-cache" });
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`API Error: ${res.status}. Response: ${errorText}`);
    }
    try {
      return await res.json();
    } catch (error) {
      throw new Error(`Failed to parse JSON. Error: ${error.message}`);
    }
  }
  
  const txUrl = `${host}/api/getTransactions?address=${address}`;
  const balanceUrl = `${host}/api/getBalance?address=${address}`;
  const tokenUrl = `${host}/api/getTokenTx?address=${address}`;

  const [txData, balanceData, tokenData] = await Promise.all([
    fetchData(txUrl),
    fetchData(balanceUrl),
    fetchData(tokenUrl)
  ]);

  return { txData, balanceData, tokenData };
}

function fromWei(weiValue) {
  return Number(weiValue) / 1e18;
}

// ---------- New Functions for ML Metrics ----------

// These functions assume your separate ML endpoints return a JSON object containing { result: <numeric_value> }.

async function getTransactionCount(address) {
  const host = process.env.NEXT_PUBLIC_HOST_URL || "";
  const res = await fetch(`${host}/api/getTxCount?address=${address}`, { cache: "no-cache" });
  if (!res.ok) {
    const errorMsg = await res.text();
    throw new Error(`Error fetching transaction count: ${errorMsg}`);
  }
  return (await res.json());
}

async function getWalletAgeData(address) {
  const host = process.env.NEXT_PUBLIC_HOST_URL || "";
  const res = await fetch(`${host}/api/getWalletAge?address=${address}`, { cache: "no-cache" });
  if (!res.ok) {
    const errorMsg = await res.text();
    throw new Error(`Error fetching wallet age: ${errorMsg}`);
  }
  return (await res.json());
}

async function getAvgTxValue(address) {
  const host = process.env.NEXT_PUBLIC_HOST_URL || "";
  const res = await fetch(`${host}/api/getAvgTxValue?address=${address}`, { cache: "no-cache" });
  if (!res.ok) {
    const errorMsg = await res.text();
    throw new Error(`Error fetching average transaction value: ${errorMsg}`);
  }
  return (await res.json());
}

/**
 * Combines the ML metrics from individual endpoints and computes transaction_frequency.
 */
async function getMLMetrics(address) {
  const [txCountData, walletAgeData, avgTxData] = await Promise.all([
    getTransactionCount(address),
    getWalletAgeData(address),
    getAvgTxValue(address)
  ]);

  // Assume endpoints return numeric value in property 'result'
  const transaction_count = Number(txCountData.result);
  const wallet_age = Number(walletAgeData.result);
  const avg_transaction_value = Number(avgTxData.result); // already in ETH or converted accordingly

  const transaction_frequency = wallet_age > 0 ? transaction_count / wallet_age : transaction_count;
  return {
    transaction_count,
    avg_transaction_value,
    wallet_age,
    transaction_frequency,
  };
}

/**
 * Calls the prediction API endpoint with the computed ML features.
 */
async function getRiskPrediction(mlFeatures) {
  const host = process.env.NEXT_PUBLIC_HOST_URL || "";
  const { transaction_count, avg_transaction_value, wallet_age, transaction_frequency } = mlFeatures;
  
  const predictionUrl =
    `${host}/api/predictRisk?transaction_count=${transaction_count}` +
    `&avg_transaction_value=${avg_transaction_value}` +
    `&transaction_frequency=${transaction_frequency}` +
    `&wallet_age=${wallet_age}`;
  
  const res = await fetch(predictionUrl, { cache: "no-cache" });
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Error fetching risk prediction: ${errorText}`);
  }
  return await res.json();
}

// ---------- Main Portfolio Page Component ----------

export default async function PortfolioPage({ params }) {
  const { address } = await params;
  let blockchainData;
  try {
    blockchainData = await getWalletData(address);
  } catch (error) {
    return (
      <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif", color: "red" }}>
        <h1>Error Fetching Data for Wallet: {address}</h1>
        <p>{error.message}</p>
      </div>
    );
  }
  
  const { txData, balanceData, tokenData } = blockchainData;
  const balanceInEth = fromWei(balanceData && balanceData.result);
  
  // Get ML metrics from separate endpoints.
  let mlFeatures = {};
  try {
    mlFeatures = await getMLMetrics(address);
  } catch (error) {
    mlFeatures = {
      transaction_count: 0,
      avg_transaction_value: 0,
      wallet_age: 0,
      transaction_frequency: 0,
    };
  }
  
  // Get ML risk prediction from the predictRisk endpoint.
  let riskPrediction = { prediction: "Unavailable" };
  try {
    riskPrediction = await getRiskPrediction(mlFeatures);
  } catch (error) {
    riskPrediction = { prediction: error.message };
  }
  
  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1>Portfolio for Wallet: {address}</h1>
      
      <section style={{ marginTop: "2rem" }}>
        <h2>Wallet Balance</h2>
        <p>Balance: {balanceInEth} ETH</p>
      </section>
      
      <section style={{ marginTop: "2rem" }}>
        <h2>Transaction History</h2>
        {txData.result && txData.result.length > 0 ? (
          <ul style={{ maxHeight: "300px", overflowY: "scroll" }}>
            {txData.result.map((tx) => (
              <li key={tx.hash} style={{ marginBottom: "0.5rem" }}>
                <strong>Hash:</strong> {tx.hash} <br />
                <strong>From:</strong> {tx.from} <br />
                <strong>To:</strong> {tx.to} <br />
                <strong>Value:</strong> {tx.value}
              </li>
            ))}
          </ul>
        ) : (
          <p>No transactions found.</p>
        )}
      </section>
      
      <section style={{ marginTop: "2rem" }}>
        <h2>ERC-20 Token Transfers</h2>
        {tokenData.result && tokenData.result.length > 0 ? (
          <ul style={{ maxHeight: "300px", overflowY: "scroll" }}>
            {tokenData.result.map((tokenTx) => (
              <li key={tokenTx.hash} style={{ marginBottom: "0.5rem" }}>
                <strong>Token:</strong> {tokenTx.tokenName} ({tokenTx.tokenSymbol}) <br />
                <strong>From:</strong> {tokenTx.from} <br />
                <strong>To:</strong> {tokenTx.to} <br />
                <strong>Value:</strong> {tokenTx.value}
              </li>
            ))}
          </ul>
        ) : (
          <p>No token transfers found.</p>
        )}
      </section>
      
      <section style={{ marginTop: "2rem", padding: "1rem", border: "1px solid #ddd", borderRadius: "8px", textAlign: "center"}}>
        <h2>ML Risk Prediction</h2>
        <p>
          <strong>Risk Prediction:</strong> {riskPrediction.prediction}
        </p>
        <p>
          <strong>ML Model Features Computed:</strong> <br />
          Transaction Count: {mlFeatures.transaction_count} <br />
          Avg Transaction Value: {mlFeatures.avg_transaction_value.toFixed(6)} ETH <br />
          Transaction Frequency: {mlFeatures.transaction_frequency.toFixed(2)} per day <br />
          Wallet Age: {mlFeatures.wallet_age} days
        </p>
      </section>
    </div>
  );
}

"use client";
import { useContext, useEffect, useState } from "react";
import styles from "./page.module.css"; // Adapted from Home.module.css
import { CoinContext } from "../context/CoinContext";
import Link from "next/link";

const Home = () => {
  const { allCoin, currency } = useContext(CoinContext);
  const [displayCoin, setDisplayCoin] = useState([]);
  const [input, setInput] = useState("");

  const inputHandler = (event) => {
    setInput(event.target.value);
    if (event.target.value === "") {
      setDisplayCoin(allCoin);
    }
  };

  const searchHandler = (event) => {
    event.preventDefault();
    const coins = allCoin.filter((item) =>
      item.name.toLowerCase().includes(input.toLowerCase())
    );
    setDisplayCoin(coins);
  };

  useEffect(() => {
    setDisplayCoin(allCoin);
  }, [allCoin]);

  return (
    <div className={styles.home}>
      <div className={styles.hero}>
        <h1>Your Gateway to Smarter Crypto Trading</h1>
        <p>
          Gain real-time insights, track market trends, and make informed
          investment decisions with the world's leading cryptocurrency platform.
          Start trading today and stay ahead of the market.
        </p>
        <form onSubmit={searchHandler}>
          <input
            onChange={inputHandler}
            list="coinlist"
            value={input}
            type="text"
            placeholder="Search crypto.."
            required
          />
          <datalist id="coinlist">
            {allCoin.map((item, index) => (
              <option key={index} value={item.name} />
            ))}
          </datalist>
          <button type="submit">Search</button>
        </form>
      </div>

      <div className={styles.cryptoTable}>
        <div className={styles.tableLayout}>
          <p>#</p>
          <p>Coins</p>
          <p>Price</p>
          <p style={{ textAlign: "center" }}>24H Change</p>
          <p className={styles.marketCap}>Market Cap</p>
        </div>

        {displayCoin.slice(0, 10).map((item, index) => (
          <Link href={`/coin/${item.id}`} key={index} className={styles.tableLayout}>
            <p>{item.market_cap_rank}</p>
            <div>
              <img src={item.image} alt={item.name} />
              <p>{item.name + " - " + item.symbol}</p>
            </div>
            <p>
              {currency.symbol} {item.current_price.toLocaleString()}
            </p>
            <p
              className={
                item.price_change_percentage_24h > 0
                  ? styles.green
                  : styles.red
              }
            >
              {Math.floor(item.price_change_percentage_24h * 100) / 100}
            </p>
            <p className={styles.marketCap}>
              {currency.symbol} {item.market_cap.toLocaleString()}
            </p>
          </Link>
        ))}
      </div>

      {/* New Connect Wallets Section */}
      <div className={styles.connectSection}>
        <h2>Track All Your Wallets & Exchanges From One Place</h2>
        <p>Connect your entire portfolio to track, buy, swap, and stake your assets.</p>
        <div className={styles.walletButtons}>
          <Link href="/connect/binance"><button>Connect Binance</button></Link>
          <Link href="/connect/metamask"><button>Connect MetaMask</button></Link>
          <Link href="/connect/bitget"><button>Connect Bitget</button></Link>
          <Link href="/connect/coinbase"><button>Connect Coinbase</button></Link>
          <Link href="/connect/bybit"><button>Connect Bybit</button></Link>
          <Link href="/connect/other"><button>Connect Other</button></Link>
        </div>
      </div>
    </div>
  );
};

export default Home;

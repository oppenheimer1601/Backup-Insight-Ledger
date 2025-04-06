"use client";

import Link from "next/link";
import styles from "./styles.module.css";

const blogPosts = [
  {
    id: 1,
    title: "Crypto Market Trends: What to Expect in 2025",
    excerpt: "A deep dive into the latest trends shaping the crypto market this year.",
    date: "December 18, 2024",
    url: "https://crypto.com/en/research/2024-review-2025-ahead",
  },
  {
    id: 2,
    title: "How to Protect Your Cryptocurrency from Hacks",
    excerpt: "Security tips and best practices to keep your crypto safe from hackers.",
    date: "October 2, 2022",
    url: "https://www.digicert.com/blog/how-to-secure-your-crypto-wallet-against-hacks#:~:text=How%20to%20secure%20cryptocurrency%201%20Store%20your%20cryptocurrency,...%208%20Install%20updates%20automatically%20...%20More%20items",
  },
  {
    id: 3,
    title: "The Future of Blockchain Technology",
    excerpt: "How blockchain is evolving and impacting industries worldwide.",
    date: "April 10, 2020",
    url: "https://www.ibm.com/think/insights/the-future-of-blockchain",
  },
  {
    id: 4,
    title: "Best Altcoins to Watch in 2024",
    excerpt: "Which altcoins are gaining traction and why they might be worth investing in?",
    date: "March 18, 2025",
    url: "https://coinpedia.org/news/top-altcoins-to-watch-in-2025-expert-picks-bitcoins-next-move/",
  },
  {
    id: 5,
    title: "Bitcoin vs Ethereum: Key Differences Explained",
    excerpt: "Which cryptocurrency is better for investment in 2024?",
    date: "June 29, 2024",
    url: "https://www.investopedia.com/articles/investing/031416/bitcoin-vs-ethereum-driven-different-purposes.asp",
  },
];

export default function Blog() {
  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Crypto Blog</h1>
      <p className={styles.description}>
        Stay updated with the latest insights and trends in cryptocurrency.
      </p>

      <div className={styles.blogList}>
        {blogPosts.map((post) => (
          <div key={post.id} className={styles.blogPost}>
            <h2 className={styles.title}>{post.title}</h2>
            <p className={styles.excerpt}>{post.excerpt}</p>
            <p className={styles.date}>{post.date}</p>
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.readMore}
            >
              Read More →
            </a>
          </div>
        ))}
      </div>

      <Link href="/" className={styles.backButton}>
        ← Back to Home
      </Link>
    </div>
  );
}

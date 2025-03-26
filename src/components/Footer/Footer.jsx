"use client"; 

import styles from "./Footer.module.css";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerBottom}>
        <p>© 2025 InsightLedger - All Rights Reserved.</p>
        <div>
          <Link href="/terms" aria-label="Terms of Service">Terms of Service</Link> | 
          <Link href="/privacy" aria-label="Privacy Policy">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

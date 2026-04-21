import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.logo}>CRL<span className={styles.dot}>.</span></span>
          <span className={styles.copy}>© 2026 Charith Reddy Leburu</span>
        </div>
        <div className={styles.right}>
          <a href="https://github.com/CharithReddy007" target="_blank" rel="noreferrer" className={styles.fLink}>GitHub</a>
          <a href="https://www.linkedin.com/in/charith-reddy-b48171279/" target="_blank" rel="noreferrer" className={styles.fLink}>LinkedIn</a>
          <a href="mailto:charithleburu007@gmail.com" className={styles.fLink}>Email</a>
        </div>
      </div>
    </footer>
  );
}

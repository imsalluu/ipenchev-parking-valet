import React from 'react';
import styles from './Navbar.module.css';

export default function Navbar({ title }) {
  return (
    <header className={styles.navbar}>
      <div className={styles.left}>
        <h1 className={styles.title}>{title}</h1>
      </div>
      <div className={styles.right}>
        <button className={styles.notificationBtn}>
          <span>🔔</span>
        </button>
        <button className={styles.searchBtn}>
          <span>🔍</span>
        </button>
      </div>
    </header>
  );
}

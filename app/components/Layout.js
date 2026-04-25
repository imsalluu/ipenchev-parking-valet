import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import styles from './Layout.module.css';

export default function Layout({ children, title }) {
  return (
    <div className={styles.container}>
      <Sidebar />
      <div className={styles.main}>
        <Navbar title={title} />
        <main className={styles.content}>
          {children}
        </main>
      </div>
    </div>
  );
}

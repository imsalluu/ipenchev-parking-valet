import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Sidebar.module.css';

const navItems = [
  { name: 'Dashboard', href: '/', icon: '📊' },
  { name: 'Call Logs', href: '/calls', icon: '📞' },
  { name: 'Messages', href: '/messages', icon: '✉️' },
  { name: 'Settings', href: '/settings', icon: '⚙️' },
  { name: 'AI Script', href: '/ai-script', icon: '📜' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <span className={styles.logoIcon}>🤖</span>
        <span className={styles.logoText}>CallAssist AI</span>
      </div>
      <nav className={styles.nav}>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`${styles.navItem} ${isActive ? styles.active : ''}`}
            >
              <span className={styles.icon}>{item.icon}</span>
              <span className={styles.name}>{item.name}</span>
            </Link>
          );
        })}
      </nav>
      <div className={styles.footer}>
        <div className={styles.user}>
          <div className={styles.avatar}>JD</div>
          <div className={styles.userInfo}>
            <p className={styles.userName}>John Doe</p>
            <p className={styles.userRole}>Administrator</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

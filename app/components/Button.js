import React from 'react';
import styles from './Button.module.css';

export default function Button({ children, onClick, type = 'primary', size = 'md', className = '', disabled = false }) {
  return (
    <button 
      className={`${styles.button} ${styles[type]} ${styles[size]} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

import React from 'react';
import styles from '../css/LoadingSpinner.module.css';

const LoadingSpinner = () => (
  <div className={styles.container}>
    <div className={styles.spinner}></div>
    <div>Loading...</div>
  </div>
);

export default LoadingSpinner;

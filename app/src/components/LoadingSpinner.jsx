import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = () => (
  <div style={styles.container}>
    <div className="spinner"></div>
    <div>Loading...</div>
  </div>
);

const styles = {
  container: {
    textAlign: 'center',
    fontSize: 'clamp(20px, 3vw, 32px)',
    color: '#000',
    fontFamily: 'Playfair',
    fontWeight: 'bold',
    marginTop: '50px',
  },
};

export default LoadingSpinner;

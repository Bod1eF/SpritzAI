import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DupeContext from '../context/DupeContext';
import SearchBar from '../components/SearchBar';

const HomePage = () => {
  const [searchText, setSearchText] = useState('');
  const [showError, setShowError] = useState(false);
  const { setSearchURL } = useContext(DupeContext);
  const navigate = useNavigate();

  const handleSearchChange = (event) => {
    setSearchText(event.target.value);
    if (showError) setShowError(false);
  };

  const handleSearchClick = () => {
    if (searchText.trim() === '') {
      setShowError(true);
      return;
    }
    setSearchURL(searchText);
    navigate('/searchResultsPage');
  };

  return (
    <div style={styles.page}>
      <img src="/spritzbackground.png" alt="Background" style={styles.background} />

      <div style={styles.content}>
        <h1 style={styles.logo}>spritz</h1>
        <p style={styles.subtitle}>Discover affordable luxury.</p>

        <SearchBar value={searchText} onChange={handleSearchChange} onSubmit={handleSearchClick} />

        {showError && <div style={styles.error}>Please enter something to search!</div>}
      </div>
    </div>
  );
};

const styles = {
  page: {
    position: 'relative',
    minHeight: '100vh',
    overflowX: 'hidden',
  },
  background: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    objectFit: 'cover',
    zIndex: -1,
  },
  content: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: '10vh',
    textAlign: 'center',
  },
  logo: {
    fontFamily: 'Playfair',
    fontSize: 'clamp(48px, 10vw, 128px)',
    fontWeight: 700,
    margin: 0,
    animation: 'logoAnimation 1.5s ease-out',
  },
  subtitle: {
    fontFamily: 'Playfair',
    fontSize: 'clamp(18px, 3vw, 36px)',
    fontWeight: 400,
    marginTop: '1rem',
    animation: 'logoAnimation 1.5s ease-out',
  },
  error: {
    marginTop: '1rem',
    color: '#ff4d4f',
    background: '#fff3f3',
    padding: '8px 16px',
    borderRadius: '20px',
    fontFamily: 'Roboto',
    fontSize: '16px',
    fontWeight: '500',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    animation: 'fadeIn 0.5s ease-in-out',
  },
};

export default HomePage;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDupeContext } from '../context/DupeContext';
import SearchBar from '../components/SearchBar';
import styles from '../css/HomePage.module.css';

const HomePage = () => {
  const [searchText, setSearchText] = useState('');
  const [showError, setShowError] = useState(false);
  const { setSearchURL } = useDupeContext();
  const navigate = useNavigate();

  const handleSearchChange = (value: string) => {
    setSearchText(value);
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
    <div className={styles.page}>
      <img src="/spritzbackground.png" alt="Background" className={styles.background} />

      <div className={styles.content}>
        <h1 className={styles.logo}>spritz</h1>
        <p className={styles.subtitle}>Discover affordable luxury.</p>

        <SearchBar value={searchText} onChange={handleSearchChange} onSubmit={handleSearchClick} />

        {showError && <div className={styles.error}>Please enter something to search!</div>}
      </div>
    </div>
  );
};

export default HomePage;

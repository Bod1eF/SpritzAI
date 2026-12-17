import React, { useContext, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import DupeContext from '../context/DupeContext';
import { fetchDupe } from '../api/dupeApi';
import LoadingSpinner from '../components/LoadingSpinner';
import ProductCard from '../components/ProductCard';

const SearchResultsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { dupeResult, setDupeResult, setApiFailed, searchURL, setSearchURL, loading, setLoading } =
    useContext(DupeContext);
  console.log('searchURL', searchURL);

  // Searches come from the home page via context, or from a URL pasted after the domain
  const urlToUse =
    location.pathname !== '/searchResultsPage'
      ? decodeURIComponent(location.pathname.slice(1))
      : searchURL;
  console.log('url to use', urlToUse);

  useEffect(() => {
    if (!urlToUse) return;
    setLoading(true);

    fetchDupe(urlToUse)
      .then((result) => {
        setDupeResult(result);
        setApiFailed(false);
      })
      .catch(() => {
        setApiFailed(true);
        setDupeResult(null);
      })
      .finally(() => {
        setLoading(false);
        setSearchURL(null);
      });
  }, [urlToUse, setDupeResult, setApiFailed, setLoading, setSearchURL]);

  return (
    <div style={styles.page}>
      <img src="/spritzbackground.png" alt="Background" style={styles.background} />
      <div style={styles.overlay} />

      <div style={styles.panel}>
        <button onClick={() => navigate('/')} style={styles.newSearchButton}>
          Start a New Search
        </button>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <>
            <h2 style={styles.heading}>
              Top Match for: <span style={styles.searchedUrl}>{urlToUse}</span>
            </h2>

            <div style={styles.cards}>
              <ProductCard
                title="🔍 You Searched:"
                background="#FFF"
                image={dupeResult?.targetImage}
                name={dupeResult?.targetName}
                category={dupeResult?.targetCategory}
                description={dupeResult?.targetCopy}
                price={dupeResult?.targetPrice}
              />
              <ProductCard
                title="🌟 Our Top Match:"
                background="#FFF7F3"
                image={dupeResult?.dupeImage}
                name={dupeResult?.dupeName}
                category={dupeResult?.dupeCategory}
                description={dupeResult?.dupeCopy}
                price={dupeResult?.dupePrice}
              >
                <a href={dupeResult?.dupeLink}>
                  <strong>Link to Product:</strong>
                </a>
              </ProductCard>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const ACCENT_COLOR = '#FF662F';

const styles = {
  page: {
    position: 'relative',
    minHeight: '100vh',
    overflowY: 'auto',
    padding: '20px',
    boxSizing: 'border-box',
  },
  background: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    zIndex: -2,
  },
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    zIndex: -1,
  },
  panel: {
    margin: '80px auto',
    maxWidth: '1000px',
    width: '90%',
    background: '#F4F4F4',
    borderRadius: '30px',
    padding: '40px 30px',
    boxSizing: 'border-box',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    position: 'relative',
  },
  newSearchButton: {
    position: 'absolute',
    top: '30px',
    right: '30px',
    backgroundColor: ACCENT_COLOR,
    color: '#fff',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '20px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  heading: {
    textAlign: 'center',
    fontSize: 'clamp(20px, 3vw, 32px)',
    fontFamily: 'Playfair, serif',
    fontWeight: '400',
    marginBottom: '30px',
    color: '#333',
  },
  searchedUrl: {
    color: ACCENT_COLOR,
  },
  cards: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '30px',
    justifyContent: 'center',
    alignItems: 'stretch',
  },
};

export default SearchResultsPage;

import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDupeContext } from '../context/DupeContext';
import { fetchDupe } from '../api/dupeApi';
import LoadingSpinner from '../components/LoadingSpinner';
import ProductCard from '../components/ProductCard';
import styles from '../css/SearchResultsPage.module.css';

const SearchResultsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { dupeResult, setDupeResult, setApiFailed, searchURL, setSearchURL, loading, setLoading } =
    useDupeContext();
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
    <div className={styles.page}>
      <img src="/spritzbackground.png" alt="Background" className={styles.background} />
      <div className={styles.overlay} />

      <div className={styles.panel}>
        <button onClick={() => navigate('/')} className={styles.newSearchButton}>
          Start a New Search
        </button>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <>
            <h2 className={styles.heading}>
              Top Match for: <span className={styles.searchedUrl}>{urlToUse}</span>
            </h2>

            <div className={styles.cards}>
              <ProductCard
                title="🔍 You Searched:"
                variant="target"
                image={dupeResult?.targetImage}
                name={dupeResult?.targetName}
                category={dupeResult?.targetCategory}
                description={dupeResult?.targetCopy}
                price={dupeResult?.targetPrice}
              />
              <ProductCard
                title="🌟 Our Top Match:"
                variant="dupe"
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

export default SearchResultsPage;

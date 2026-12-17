import React from 'react';

const BUTTON_COLOR = '#9ACD32';
const BUTTON_HOVER_COLOR = '#75982D';

const SearchBar = ({ value, onChange, onSubmit }) => (
  <div style={styles.container}>
    <input
      type="text"
      style={styles.input}
      placeholder="Paste URL or Search"
      value={value}
      onChange={onChange}
      onKeyDown={(e) => {
        if (e.key === 'Enter') onSubmit();
      }}
    />
    <button
      style={styles.button}
      onClick={onSubmit}
      onMouseEnter={(e) => (e.target.style.backgroundColor = BUTTON_HOVER_COLOR)}
      onMouseLeave={(e) => (e.target.style.backgroundColor = BUTTON_COLOR)}
    >
      Search
    </button>
  </div>
);

const styles = {
  container: {
    marginTop: '2rem',
    width: 'min(90%, 600px)',
    height: '74px',
    display: 'flex',
    borderRadius: '37px',
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.15)',
    overflow: 'hidden',
    animation: 'logoAnimation 1.5s ease-out',
    backgroundColor: '#fff',
  },
  input: {
    flexGrow: 1,
    height: '100%',
    padding: '0 20px',
    border: 'none',
    outline: 'none',
    fontSize: '18px',
    fontFamily: 'Roboto',
    borderRadius: '37px 0 0 37px',
  },
  button: {
    width: '160px',
    height: '100%',
    backgroundColor: BUTTON_COLOR,
    border: 'none',
    color: '#fff',
    fontFamily: 'Roboto',
    fontSize: '20px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
};

export default SearchBar;

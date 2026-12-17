import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DupeProvider } from './context/DupeContext';
import HomePage from './pages/HomePage';
import SearchResultsPage from './pages/SearchResultsPage';

function App() {
  return (
    <DupeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/searchResultsPage" element={<SearchResultsPage />} />
          {/* Any other path is treated as an encoded product URL to search */}
          <Route path="/*" element={<SearchResultsPage />} />
        </Routes>
      </Router>
    </DupeProvider>
  );
}

export default App;

import React from 'react';
import '../styles/search.css';

const SearchInput = ({ onSearch, loading }) => {
  const [city, setCity] = React.useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-container">
      <input
        type="text"
        className="search-input"
        placeholder="Search for a city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        disabled={loading}
        aria-label="Search for a city"
      />
      <button
        type="submit"
        className="search-button"
        disabled={loading}
        aria-label="Search"
      >
        {loading ? '...' : '🔍'}
      </button>
    </form>
  );
};

export default SearchInput;

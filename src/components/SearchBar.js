import React from 'react';

function SearchBar({ searchQuery, onSearchChange }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="search Here..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
      />
      {searchQuery && (
        <button 
          className="clear-btn"
          onClick={() => onSearchChange('')}
        >
          ✕ Clear
        </button>
      )}
    </div>
  );
}

export default SearchBar;
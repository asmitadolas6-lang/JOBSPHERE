import React from 'react';
import { Search, X } from 'lucide-react';

const SearchBar = ({
  value,
  onChange,
  placeholder = 'Search by job title, company, skills, or location...',
  onClear,
  className = ''
}) => {
  return (
    <div className={`search-bar-box ${className}`}>
      <Search size={18} className="search-bar-icon" />
      <input
        type="text"
        className="search-bar-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          type="button"
          className="search-bar-clear"
          onClick={onClear || (() => onChange(''))}
          aria-label="Clear search input"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;

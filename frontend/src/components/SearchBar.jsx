import React from 'react';
import { SearchIcon, CloseIcon } from './Icons';

export default function SearchBar({
  value,
  onChange,
  placeholder = 'Search...',
  ariaLabel = 'Search'
}) {
  return (
    <div className="search-bar">
      <span className="search-bar-icon" aria-hidden="true">
        <SearchIcon size={16} />
      </span>
      <input
        type="search"
        className="search-bar-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
      />
      {value && (
        <button
          type="button"
          className="search-bar-clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <CloseIcon size={14} />
        </button>
      )}
    </div>
  );
}

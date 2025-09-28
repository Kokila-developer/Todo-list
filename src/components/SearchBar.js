import React from "react";

const SearchBar = ({ value, onChange }) => {
  return (
    <input
      className="search-bar"
      placeholder="Search todos..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="search"
    />
  );
};

export default SearchBar;

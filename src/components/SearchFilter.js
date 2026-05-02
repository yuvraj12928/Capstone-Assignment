import React, { useState } from 'react';

const SearchFilter = ({ onFilter }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onFilter(value);
  };

  return (
    <div className="search-filter">
      <input 
        type="text" 
        placeholder="Search transactions..." 
        value={searchTerm}
        onChange={handleSearch}
      />
    </div>
  );
};

export default SearchFilter;

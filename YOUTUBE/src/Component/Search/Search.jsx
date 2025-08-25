import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BsSearch } from "react-icons/bs";

const Search = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search/${query}`);
    }
  };

  return (
    <form onSubmit={handleSearch} className='search-bar flex border w-[550px]  border-gray-300 rounded-2xl mr-4 py-1.5 px-3 flex-div justify-between items-center'>
      <input
        type="text"
        placeholder="Search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-[500px] border-non rounded"
      />

        <button type="submit" className="bg-gray-200 h-8 cursor-pointer text-white px-4 py-1 rounded">
          <BsSearch className='text-black h-8 w-6' />
        </button>
    </form>
  );
};

export default Search;

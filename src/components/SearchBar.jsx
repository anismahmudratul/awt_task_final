import React, { useContext } from 'react';

import { StudentContext } from '../context/StudentContext';

const SearchBar = () => {

  const { search, setSearch } = useContext(StudentContext);

  return (

    <input
      type="text"
      placeholder="Search student..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

  );

};

export default SearchBar;
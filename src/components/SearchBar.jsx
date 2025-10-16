import React, { useState } from 'react'

const SearchBar = ( {onSearch, onRegionChange} ) => {
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('');

  const handleChange = (e) => {
    setSearch(e.target.value);
    onSearch(e.target.value)
  };

  const handleRegionChange = (e) => {
    setRegion(e.target.value);
    onRegionChange(e.target.value)
  }

  return (
    <div>
      <div className='flex flex-col sm:flex-row gap-4 mb-6'>
           <input type="text" 
           value={search}
           onChange={handleChange}
            placeholder='search by name...'
            className='border border-gray-400 rounded px-3 py-2 w-full sm:w-1/2 focus:outline-none focus:border-indigo-500' />
                <select value={region} onChange={handleRegionChange} className='border border-gray-400 rounded px-3 py-2 w-full sm:w-1/2 focus:outline-none focus:border-indigo-500'>
                <option value="">All Regions</option>
                <option value="africa">Africa</option>
                <option value="americas">Americas</option>
                <option value="asia">Asia</option>
                <option value="europe">Europe</option>
                <option value="oceania">Oceania</option>
                <option value="antarctic">Antarctic</option>
            </select>
        </div>
    </div>
  )
}

export default SearchBar
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import CountryStore from '../store/CountryStore'
import SearchBar from './SearchBar';

const CountryCards = () => {
  const { countries, loading, error, fetchCountryData } = CountryStore();
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('');


  const filteredCountries = countries.filter(country => {
    const matchesSearch = country.name.common.toLowerCase().startsWith(search.toLowerCase());
    const matchesRegion = !region || country.region.toLowerCase() === region;
    return matchesSearch && matchesRegion;
  });



  useEffect(() => {
    fetchCountryData();
  }, [fetchCountryData]);

  if (loading) return <div>Loading countries...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <div>
      <SearchBar onRegionChange={setRegion} onSearch={setSearch} />
      <div className='p-6 mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8'>
        {filteredCountries.slice(0, 12).map((country, index) => (
          <Link to={`/countries/${country.name.common}`} key={index}>
            <div className='border border-gray-300 rounded-xl p-4 shadow hover:shadow-lg transition'>
              <p className='text-indigo-600 hover:underline text-lg font-bold'>{country.name.common}</p>
              <p className='text-gray-600 text-sm mt-1'>Region: {country.region}</p>
              <p className='text-gray-600 text-sm mt-1'>Population: {country.population.toLocaleString()}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>

  )
}

export default CountryCards









import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import CountryStore from '../store/CountryStore';


const CountryDetails  = () => {

  const { name } = useParams();
  const { countries, loading, error, fetchCountryData } = CountryStore();

  useEffect(() => {

    if (countries.length === 0) {
      fetchCountryData();
    }
  }, [countries.length, fetchCountryData]);

  const country = countries.find(cnty => cnty.name.common.toLowerCase() === decodeURIComponent(name).toLowerCase())

  if (loading) return <div>Loading countries...</div>;
  if (error) return <div>Error: {error}</div>
  if (!country) return <div>Loading...</div>

  return (
    <div className='p-6  items-center mt-8'>
      
      <div className="my-10 flex-row md:flex justify-between bg-white rounded-lg p-6">
        <div className='md:w-[40%] mb-8 flex-row'>
            <img className='w-full shadow-xl rounded-lg' src={country.flags.png} alt={country.name.common} />
            <p className='mt-4 text-xl md:text-2xl text-gray-600'>{country.flags.alt}</p>
        </div>
         <div className='md:w-1/2 p-3'>
          <h1 className="text-3xl  text-indigo-600 font-bold">{country.name.common}</h1>
          <div className='flex-row space-y-2 text-xl md:text-2xl'>
              <p>Official Name: {country.name.official}</p>
              <p>Capital: {country.capital?.[0]}</p>
              <p>Region: {country.region}</p>
              <p>Population: {country.population.toLocaleString()}</p>
              <p>Area: {country.area.toLocaleString()} kmsqr</p>
          </div>
          </div>
      </div>
      <div className='w-[100%] p-8'>
          <Link to="/countries" className="w-full justify-center flex bg-indigo-600 shadow-lg text-white px-4 py-4 mt-4 rounded-md">← Back to All Countries</Link>
      </div>
      
    </div>
  )
}

export default CountryDetails 
import React from 'react'
import SearchBar from '../components/SearchBar'
import CountryCards from '../components/CountryCards'
import Footer from '../components/Footer'

const Countries = () => {
  return (
    <div className='p-6'>
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Countries</h2>

      <CountryCards />

    </div>
  )
}

export default Countries












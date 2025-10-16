import React from 'react'
import banner from '../assets/banner.jpg'
import { Link } from 'react-router-dom'

const Banner = () => {
  return (
    <div className='mt-20 mb-12 flex-row md:flex '>
        <div className='md:w-1/2  p-8 justify-center items-center rounded-lg'>
            <h1 className="text-4xl font-extrabold md:mt-16 tracking-tight text-gray-900 sm:text-5xl">
                <span className="block xl:inline">Explore Countries with <br /></span>
                <span className="block text-indigo-600 xl:inline">
                    Real-Time Data
                </span>
            </h1>
            <p className=" my-6 text-base text-gray-500 sm:max-w-md lg:text-xl">
            Discover details about every country around the world – from
            capitals to regions!
            </p>
            <div className="flex items-center flex-col space-y-4 md:space-y-0 sm:flex-row sm:space-x-4">
                <Link
                  to="/countries"
                  className="w-full  flex items-center justify-center px-6 py-3 text-lg text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
                >
                  Explore Now
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-4 ml-1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </Link>
                <Link
                  to="/about"
                  className="flex w-full justify-center items-center py-3.5 px-6  text-gray-500 bg-gray-100 rounded-md hover:bg-gray-200 hover:text-gray-600"
                >
                  Learn More
                </Link>
              </div>
        </div>
        <div className='md:w-1/2 px-8 w-full'>
        <div className='overflow-hidden rounded-md shadow-xl'>
            <img className='w-full' src={banner} alt="banner" />
        </div>
        </div>
        

    </div>
  )
}

export default Banner
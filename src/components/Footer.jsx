import React from 'react'

const Footer = () => {
  return (
    <div
    className=" text-center pt-6 mt-12 border-t-1 border-gray-600">
    <div className="container p-6">
      <div className="grid gap-4 grid-cols-6">
        <div className="mb-6 lg:mb-0">
          <img
            src="https://tecdn.b-cdn.net/img/new/fluid/city/113.webp"
            className="w-full rounded-md shadow-lg" />
        </div>
        <div className="mb-6 lg:mb-0">
          <img
            src="https://tecdn.b-cdn.net/img/new/fluid/city/111.webp"
            className="w-full rounded-md shadow-lg" />
        </div>
        <div className="mb-6 lg:mb-0">
          <img
            src="https://tecdn.b-cdn.net/img/new/fluid/city/112.webp"
            className="w-full rounded-md shadow-lg" />
        </div>
        <div className="mb-6 lg:mb-0">
          <img
            src="https://tecdn.b-cdn.net/img/new/fluid/city/114.webp"
            className="w-full rounded-md shadow-lg" />
        </div>
        <div className="mb-6 lg:mb-0">
          <img
            src="https://tecdn.b-cdn.net/img/new/fluid/city/115.webp"
            className="w-full rounded-md shadow-lg" />
        </div>
        <div className="mb-6 lg:mb-0">
          <img
            src="https://tecdn.b-cdn.net/img/new/fluid/city/116.webp"
            className="w-full rounded-md shadow-lg" />
        </div>
      </div>
    </div>

    {/* <!--Copyright section--> */}
    <div
      className="p-4 text-center text-indigo-600">
      © 2025 Copyright:
      <a className="dark:text-neutral-400" href="https://tw-elements.com/"
      > OmiachiTech</a>
    </div>
  </div>
  )
}

export default Footer
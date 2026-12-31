import React from 'react'
import { Link } from 'react-router-dom'
import feature from '../../assets/featured.webp'

const Featuredollection = () => {
  return (
    <>
        
        <section className='py-16 px-4 lg:px-0'>
<div className="container mx-auto flex flex-col-reverse lg:flex-row item-center bg-green-100 rounded">
    {/* left */}
   <div className="w-full lg:w-1/2 p-4 sm:p-8 text-center flex flex-col items-center justify-center">
  <h2 className='text-sm sm:text-base lg:text-lg font-semibold text-gray-700 mb-2'>
    Comfort and Style 
  </h2>
  <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-4 sm:mb-6 leading-tight">
    Apparel made for your everyday life
  </h2>
  <p className="text-sm sm:text-base lg:text-lg text-gray-600 mb-4 sm:mb-6">
    Discover high quality, comfortable clothing that effortlessly blends
    fashion and function. Designed to make you look and feel great everyday.
  </p>
  <Link to="/collections/all" className='bg-black text-white px-5 py-2 sm:px-6 sm:py-3 rounded text-base sm:text-lg hover:bg-gray-800'>
    Shop now
  </Link>
</div>
        {/* right */}
        <div className="lg:w-1/2">
        <img src={feature} alt="Featured collection"
        className='w-full h-full object-cover lg:rounded-tr-3xl lg:rounded-br-3xl' /></div>

</div>
        </section>
      
    </>
  )
}

export default Featuredollection

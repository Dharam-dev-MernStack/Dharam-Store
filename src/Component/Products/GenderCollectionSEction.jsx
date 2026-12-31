import React from 'react'
import menCollectionImage from '../../assets/mens-collection.webp'
import womencollectionImage  from '../../assets/womens-collection.webp'
import { Link } from 'react-router-dom'

const GenderCollectionSEction = () => {
  return (
    <>
    <section className='py-16 px-4 lg:px-0'>
        <div className="container mx-auto flex flex-col md:flex-row gap-8">
            {/* womenc collection  */}
            <div className="relative flex-1">
                <img src={womencollectionImage} alt="women collection"
                className='w-full h-[700px] object-cover' />
                <div className="absolute bottom-8 left-8 bg-white p-4">
                    <h2 className='font-bold text-2xl text-gray-900 mb-3 opacity-70'>Women's Collection </h2>
                    <Link to="/collections/all?gender=Women" 
                    className='text-gray-900 underline'>Shop Now</Link>
                </div>
            </div>
            {/* mens collection */}
             <div className="relative flex-1">
                <img src={menCollectionImage} alt="women collection"
                className='w-full h-[700px] object-cover' />
                <div className="absolute bottom-8 left-8 bg-white p-4">
                    <h2 className='font-bold text-2xl text-gray-900 mb-3 opacity-70'>men's Collection </h2>
                    <Link to="/collections/all?gender=men" 
                    className='text-gray-900 underline'>Shop Now</Link>
                </div>
            </div>

        </div>
         
    </section>
      
    </>
  )
}

export default GenderCollectionSEction

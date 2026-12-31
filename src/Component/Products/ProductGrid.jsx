import React from 'react'
import { Link } from 'react-router-dom'

const ProductGrid = ({ product }) => {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {
          product.map((elem) => {
            // dono format handle karo
            const id = elem.id || elem._id
            const name = elem.name || elem.Name
            const image = elem.image || elem.images?.[0]?.url

            return (
              <Link key={id} to={`/product/${id}`} className='block'>
                <div className="bg-white p-4 rounded-lg">
                  <div className="w-full h-96 mb-4">
                    <img src={image} alt={name}
                      className='w-full h-full object-cover rounded' />
                  </div>
                  <h3>{name}</h3>
                  <p>₹{elem.price}</p>
                </div>
              </Link>
            )
          })
        }
      </div>
    </>
  )
}

export default ProductGrid
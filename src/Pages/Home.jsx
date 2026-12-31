import React from 'react'
import Hero from '../Component/Layout/Hero'
import GenderCollectionSEction from '../Component/Products/GenderCollectionSEction'
import NewArrivals from '../Component/Products/NewArrivals'
import ProductDetal from '../Component/Products/ProductDetal'
import ProductGrid from '../Component/Products/ProductGrid'
import Featuredollection from '../Component/Products/Featuredollection'
import FeaturedSection from '../Component/Products/FeaturedSection'

const placeholderProducts=
[
  {
    _id: 11,
    Name: "Floral Summer Dress",
    price: 1499,
    images: [{ url: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80" }]
  },
  {
    _id: 12,
    Name: "Elegant White Dress",
    price: 1799,
    images: [{ url: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80" }]
  },
  {
    _id: 13,
    Name: "Women Casual Top",
    price: 799,
    images: [{ url: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80" }]
  },
  {
    _id: 14,
    Name: "Denim Jeans For Women",
    price: 1299,
    images: [{ url: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80" }]
  },
  {
    _id: 15,
    Name: "Printed sandel",
    price: 999,
    images: [{ url: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80" }]
  },
  {
    _id: 16,
    Name: "Stylish Co-ord Set",
    price: 1599,
    images: [{ url: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=800&q=80" }]
  },
  {
    _id: 17,
    Name: "Women Handbag",
    price: 1899,
    images: [{ url: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80" }]
  },
  {
    _id: 18,
    Name: "Women Heels",
    price: 2199,
    images: [{ url: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80" }]
  },
]
const Home = () => {
  return (
    <div>
      <Hero/>
      <GenderCollectionSEction/>
      <NewArrivals/>

      {/* best seller */}
      <h2 className='text-3xl text-center font-bold mb-4'>Best Seller</h2>
      <ProductDetal/>
      <div className="container mx-auto">
        <h2 className='text-3xl text-center font-bold mb-4 '>
          Top wears For women
        </h2>
        <ProductGrid product={placeholderProducts}/>
      </div>
      <Featuredollection/>
      <FeaturedSection/>
      
    </div>
  )
}

export default Home

import React, { useEffect, useRef, useState } from 'react'
import { FaFilter } from 'react-icons/fa';
import { FaXmark } from 'react-icons/fa6';
import FilterSidebar from '../Component/Products/FilterSidebar';
import SortOption from '../Component/Products/SortOption';
import ProductGrid from '../Component/Products/ProductGrid'

const CollectionPage = () => {

    const [products, setProducts] = useState([])
    const sidebarRef = useRef(null)
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)

    const toggleSidebar = () => {
      setIsSidebarOpen(!isSidebarOpen)
    }

    const handleClickOutside = (e) => {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target)) {
        setIsSidebarOpen(false)
      }
    }

    useEffect(() => {
      document.addEventListener("mousedown", handleClickOutside)
      return () => {
        document.removeEventListener("mousedown", handleClickOutside)
      }
    }, [])

    useEffect(() => {
        setTimeout(() => {
            const fetchProducts = [
                { id: 1, name: "Men Black T-Shirt", price: 499, oldPrice: 999, category: "men", collection: "men", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80", rating: 4.5 },
                { id: 2, name: "Women Denim Jacket", price: 1499, oldPrice: 2499, category: "women", collection: "women", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80", rating: 4.8 },
                { id: 3, name: "Running Shoes", price: 1999, oldPrice: 2999, category: "men", collection: "men", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80", rating: 4.7 },
                { id: 4, name: "Women White Top", price: 699, oldPrice: 1199, category: "women", collection: "women", image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&q=80", rating: 4.3 },
                { id: 5, name: "Classic Watch", price: 2499, oldPrice: 3999, category: "accessories", collection: "accessories", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80", rating: 4.9 },
                { id: 6, name: "Men Blue Jeans", price: 999, oldPrice: 1799, category: "men", collection: "men", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80", rating: 4.4 },
                { id: 7, name: "Women Handbag", price: 1299, oldPrice: 2199, category: "women", collection: "women", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80", rating: 4.6 },
                { id: 8, name: "Sunglasses", price: 799, oldPrice: 1499, category: "accessories", collection: "accessories", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80", rating: 4.2 },
            ]
            setProducts(fetchProducts)
        }, 1000);
    }, [])

  return (
    <div className="flex flex-col lg:flex-row min-h-screen">

      {/* Mobile filter button */}
      <button 
        onClick={toggleSidebar}
        className="lg:hidden border m-4 p-2 flex justify-center items-center rounded">
        <FaFilter className='mr-2'/> Filter
      </button>

     

      {/* Filter Sidebar */}
      <div ref={sidebarRef}
        className={`${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 z-50 w-64 left-0 bg-white overflow-y-auto transition-transform duration-300 lg:static lg:translate-x-0 lg:shrink-0 lg:border-r`}> 
        {/* Close button - sirf mobile me */}
        <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden absolute top-4 right-4">
          <FaXmark size={20} />
        </button>
        <FilterSidebar/>
      </div>

      {/* Right side - YAHI MAIN FIX HAI */}
      <div className='flex-1 flex flex-col p-4 min-w-0'>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <h2 className="text-2xl uppercase">All Collection</h2>
          <SortOption/>
        </div>

        <ProductGrid product={products}/>
      </div>

    </div>
  )
}

export default CollectionPage
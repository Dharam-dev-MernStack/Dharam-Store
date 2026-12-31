import React, { useEffect, useRef, useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const NewArrivals = () => {
   const scrollRef = useRef(null)
 
   const scrollLeft=()=>{
      scrollRef.current.scrollBy({left:-300,behavior:"smooth"})
    
   }
   const scrollRight=()=>{
      scrollRef.current.scrollBy({left:300,behavior:"smooth"})
   }

   
    const newarrivalproduct=[
        {
           id:"1",
           name:"stylish jacket",
           price:120,
           images:{
            url:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
            alt:"stylish jacket"
           }
        },
        {
           id:"2",
           name:"stylish pant",
           price:120,
           images:{
            url:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80",
            alt:"stylish jacket"
           }
        },
        {
           id:"3",
           name:"stylish tshirt",
           price:120,
           images:{
            url:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
            alt:"stylish jacket"
           }
        },
        {
           id:"4",
           name:"stylish shirt",
           price:120,
           images:{
            url:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80",
            alt:"stylish jacket"
           }
        },
        {
           id:"5",
           name:"stylish jeans",
           price:120,
           images:{
            url:"https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80",
            alt:"stylish jacket"
           }
        },
        {
           id:"6",
           name:"stylish shorts",
           price:120,
           images:{
            
            url:"https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&q=80",
            alt:"stylish jacket"
           }
        },
        {
           id:"7",
           name:"stylish top",
           price:120,
           images:{
            url:"https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
            alt:"stylish jacket"
           }
        },
        {
           id:"8",
           name:"stylish jacket",
           price:120,
           images:{
            url:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
            alt:"stylish jacket"
           }
        }
    ]
   
  return (
    <>
    <section className='py-16 px-4 lg:px-0'>
        <div className="container mx-auto text-center mb-10 relative">
            <h2 className='text-3xl font-bold mb-4'>Explore New Arrivals</h2>
            <p className="text- text-gray-600 mb-8">
                Discover the latest straight of the runway,freshly added to keep your wardrobe on the cutting edge of fashion
            </p>
            {/* scroll btn */}
            <div className="absolute right-0 bottom-[-30px] flex space-x-2">
                <button onClick={scrollLeft}   className='p-2 rounded border bg-white text-black'>
                    <FiChevronLeft className='text-2xl'/>
                </button>
                 <button onClick={scrollRight} className='p-2 rounded border bg-white text-black'>
                    <FiChevronRight className='text-2xl'/>
                </button>
            </div>

        </div>
        {/* scrollable content */}
<div ref={scrollRef} className="container mx-auto overflow-scroll flex space-x-6 relative ">
   {
      newarrivalproduct.map((elem)=>{
         return(
<div key={elem.id} className="shrink-0  ">
   <img 
          src={elem.images.url} 
          alt={elem.images.alt}
          className="w-[250px] h-[300px] object-cover"
        />
         <h3 className=" px-2 text-lg font-semibold text-gray-900 capitalize mt-2">{elem.name}</h3>
        <p className="px-2 text-base font-bold text-green-600">${elem.price}</p>
</div>
     ) })

   }
</div>

    </section>

      
    </>
  )
}

export default NewArrivals

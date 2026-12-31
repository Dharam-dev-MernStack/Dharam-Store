import React, { useEffect, useState } from 'react'
import { toast } from 'sonner'
import ProductGrid from './ProductGrid'

const similarProduct=[
   {
     _id: 1,
    Name: "White T-Shirt",
    price: 499,
    images: [{ url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80" }]
  },
  {
    _id: 2,
    Name: "Black Graphic Tee",
    price: 699,
    images: [{ url: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80" }]
  },
  {
    _id: 3,
    Name: "Grey Hoodie",
    price: 1299,
    images: [{ url: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80" }]
  },
  {
    _id: 4,
    Name: "Denim Jacket",
    price: 1899,
    images: [{ url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80" }]
  },
  {
    _id: 5,
    Name: "Red Nike Shoe",
    price: 2999,
    images: [{ url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80" }]
  },
  {
    _id: 6,
    Name: "White Sneaker",
    price: 2499,
    images: [{ url: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80" }]
  },
  {
    _id: 7,
    Name: "Women Dress",
    price: 1499,
    images: [{ url: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80" }]
  },
  {
    _id: 8,
    Name: "Hand Bag",
    price: 1799,
    images: [{ url: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80" }]
  },
  {
    _id: 9,
    Name: "Watch",
    price: 3999,
    images: [{ url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80" }]
  },
  {
    _id: 10,
    Name: "Headphones",
    price: 1999,
    images: [{ url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80" }]
  },
]
const selectedProduct = {
    name:"stylish jacket",
    price:120,
    originalPrice:150,
    description:"perfect for any  occation",
    brand:"Fashion Brand",
    material:"Leather",
    sizes:["s","m","l","xl"],
    colors:["red","black","teal"],
    images:[{
  url: "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600&q=80",      altText:"stylish jacket 1"},
     { url:"https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=600&q=80",
      altText:"stylish jacket 2"
    }]

}

const ProductDetal = () => {
    const [mainImage,setMainImage]=useState(null)
    const[selectSize,setSelectsize]=useState("")
    const[selectColor,setselectcolor]=useState("")
    const[quantity,setquantity]=useState(1)
    const [isbuttondisable,setisbuttondisable]=useState(false)
    

    const handleAddToCart=()=>{
        if(!selectSize || !selectColor){
toast.error("please select size and color before Add To Cart",
    {duration:1000})
    return;
        }
        setisbuttondisable(true)
        setTimeout(() => {
            toast.success("Product Added To Cart",{
                duration:1000
            })
            setisbuttondisable(false)
            
        }, 200);
        
    }
    const handlequantitychange=(action)=>{
if(action==="plus"){
    setquantity((prev)=>prev+1)
}
if(action==="minus" && quantity>1){
    setquantity((prev)=>prev-1)
}
    }

   useEffect(() => {
  if (selectedProduct?.images?.length > 0) {
    setMainImage(selectedProduct.images[0].url)
  }
}, [selectedProduct?._id]) // <-- pura selectedProduct mat likho, sirf _id likho
  return (
    <>
    <div className="p-6">
        <div className="max-w-6xl mx-auto bg-white p-8  rounded-lg">
            <div className="flex flex-col md:flex-row">
                {/* left thumbnail */}
                <div className="hidden md:flex flex-col space-4 mr-6">
{
    selectedProduct.images.map((img,index)=>{
    
        return(
            <img key={index}
             src={img.url}
              alt={img.altText||`thumbnails ${index}` }
              className=' m-1 w-30 h-20 object-cover rounded-lg cursor-pointer border'
              onClick={()=>setMainImage(img.url)}
              />
        )
    })
}
                </div>
                {/* main image */}
                <div className="md:w1/2">
                <div className="mb-4">
                    <img src={mainImage} alt="main product" className='w-full h-auto rounded-lg object-cover ' />
                    </div>
                    </div>
                    {/* mobile thumbnail  */}
                   <div className="md:hidden flex overscroll-x-scroll space-x-4 mb-4">
                    {
    selectedProduct.images.map((img,index)=>{
    
        return(
            <img key={index}
             src={img.url}
              alt={img.altText||`thumbnails ${index}` }
              className=' m-1 w-30 h-20 object-cover rounded-lg cursor-pointer border'
              onClick={()=>setMainImage(img.url)}
              />
        )
    })
}
                    </div> 
                    {/* right section  */}
                    <div className="md:w-1/2 md:ml-10
                    ">
                        <h1 className='text-2xl md:text-3xl font-semibold mb-2'>

                            {
                                selectedProduct.name
                            }
                        </h1>
                        <p className='text-lg text-gray-600 mb-1 line-through'>
                            {selectedProduct.originalPrice && `${selectedProduct.originalPrice}` }
                        </p>
                        <p className="text-xl text-gray-600 mb-2">
                            ${selectedProduct.price}
                        </p>
                        <p className="text-gray-600 mb-4">
                            {selectedProduct.description}
                        </p>
                        <div className="mb-4">
                            <p className="text-gray-700">Color:</p>
                            <div className="flex gap-2 mt-2">
                                {selectedProduct.colors.map((color)=>{
                                    return(
                                    <button key={color}
                                    onClick={()=>setselectcolor(color)}
                                    className={`w-8 h-8 rounded-full border cursor-pointer ${selectColor===color
                                        ?"border-4 border-green-800":"border-gray-300"}` }
                                    style={{backgroundColor:color.toLocaleLowerCase(),filter:"brightness(o.5)",}}>

                                    </button>
                                )})}
                            </div>
                        </div>
                        <div className="mb-4 ">
                            <p className='text-gray-700'>Size:</p>
                            <div className="flex gap-2 mt-2">{selectedProduct.sizes.map((size)=>{
                                return(
                                
                                   <button key={size}
                                   onClick={()=>setSelectsize(size)}
                                    className={ `px-4 py-2 rounded border cursor-pointer 
                                     ${selectSize===size?" bg-black text-white":"border-gray-600"}`}>
                                    {size}
                                   </button> 
                                )

                            })}</div>
                        </div>
                    
                            <div className="mb-6">
                                <p className='text-gray-700'>Quantity:</p>
                                <div className="flex item-center space-x-4 mt-2">
                                    <button
                                    onClick={()=>handlequantitychange("minus")}
                                     className='px-2 py-1 bg-gray-200 rounded text-lg '>-</button>
                                    <span className='text-lg py-1'>{quantity}</span>
                              <button
                              onClick={()=>handlequantitychange("plus")}
                               className='px-2 py-1 bg-gray-200 rounded text-lg '>+</button>

                                </div>
                            </div>
                            <button
                            onClick={handleAddToCart}
                            disabled={isbuttondisable}
                             className={`bg-black text-white py-1 px-6 rounded w-full mb-4${isbuttondisable?"cursor-not-allowed opacity-50":"hover:bg-gray-900"}`}>
                               {isbuttondisable?"Adding....." :"AddToCart"}
                                </button>
                            <div className="mt-10 text-gray-700">
                                <h3 className="text-xl font-bold mb-4">Characteristics:</h3>
                               <table className='w-full text-left text-sm text-gray-600' >
                    <tbody>
                       <tr>
                        <td className='py-1'>Brand:</td>
                        <td className='py-1'> {selectedProduct.brand}</td>
                        </tr> 
                        <tr>
                            <td className='py-1'>Material:</td>
                            <td className='py-1'> {selectedProduct.material}</td>
                        </tr>
                    </tbody>
                               </table>
                                </div>
                            </div>
            </div>
            <div className="mt-20 ">
                <h2 className="text-2xl text-center font-medium">
                    You may also like
                </h2>
                <ProductGrid  product={similarProduct}/>
            </div>
        </div>
    </div>
      
    </>
  )
}

export default ProductDetal

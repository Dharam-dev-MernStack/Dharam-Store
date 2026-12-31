import React from 'react'
import { RiDeleteBin3Line } from 'react-icons/ri'

const CartContent = () => {
   const cartProduct = [
    {
        productId:1,
        productName:"Tshirt",
        size:"M",
        color:"red",
        quantity:1,
        price:29,
        image:"https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&q=80"

    },
     {
        productId:2,
        productName:"Shirt",
        size:"M",
        color:"Blue",
        quantity:1,
        price:49,
        image:"https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&q=80"

    },
   ]
  return (
    <div>
       { cartProduct.map((product,index)=>{
        return(
<div key={index} className='flex item-start justify-between py-4 border-b'>
    <div className="flex items-start">
        <img src={product.image} alt={product.productName} className='w-20 h-24 object-cover mr-4 rounded' />
        <div>
            <h3>{product.productName}</h3>
            <p className='text-sm text-gray-500'>{product.size} | {product.color}</p>
            <div className="flex items-center mt-2">
                <button className='border-rounded px-2 py-1 text-xl font-medium'>-</button>
<span className='mx-4'>{product.quantity}</span>
                <button className='border-rounded px-2 py-1 text-xl font-medium'>+</button>
            </div>
        </div>
    </div>
    <div>
       <p>$ {product.price.toLocaleString()}</p> 
       <button>
        <RiDeleteBin3Line className='h-6 w-6 mt-2 text-red-600'/>
       </button>
    </div>
</div>
       )})}
      
    </div>
  )
}

export default CartContent

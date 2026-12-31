import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const MyorderPage = () => {
const [order,setorder]=useState([])
const navigate  = useNavigate()
useEffect(()=>{
    setTimeout(() => {
        const mockdata=[
            {
                _id:"1234",
                createdAt:new Date(),
                shippingAddress:{city:"mumbai",country:"india"},
                orderitems:[
                    {
                        name:"product1",
                        image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80" 
                    },

                ],
                totalPrice:100,
                isPaid:true,

            },
             {
                _id:"5678",
                createdAt:new Date(),
                shippingAddress:{city:"banglore",country:"india"},
                orderitems:[
                    {
                        name:"product2",
                        image:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80" 
                    },

                ],
                totalPrice:300,
                isPaid:true,

            }
        ]
        
        setorder(mockdata)
    }, 1000);

},[])
const handleRowClick =(OrderId)=>{
navigate(`/order/${OrderId}`)
}
  return (
    <>
<div className="max-w-7xl mx-auto p-4 sm:p-6">
<h2 className='text-xl sm:text-xl font-bold mb-6'>
    My Orders
</h2>
<div className="relative shadow-md rounded-lg overflow-hidden">
    <table className="min-w-full text-left text-shadow-gray-500">
<thead className='bg-gray-100 text-xs uppercase text-gray-700'>
    <tr>
        <th className='yp-2 px-4 sm:py-3'>Image</th>
         <th className='yp-2 px-4 sm:py-3'>OrderId</th>
          <th className='yp-2 px-4 sm:py-3'>Created</th>
           <th className='yp-2 px-4 sm:py-3'>Shipping Address</th>
            <th className='yp-2 px-4 sm:py-3'>Items</th>
             <th className='yp-2 px-4 sm:py-3'>Price</th>
              <th className='yp-2 px-4 sm:py-3'>Status</th>
    </tr>
</thead>
<tbody>
    {
        order.length>0?(
            order.map((elem)=>{
                return(
                    <tr
                     key={elem._id} 
                     onClick={()=>handleRowClick(order._id)}
                     className='border-b hover:border-gray-50 cursor-pointer'>
                       <td  className='py-2 px-2 sm:py-4 sm:px-4'>
<img src={elem.orderitems[0].image} alt="img"
className='w-10 h-10 sm:w-12 h-12 object-cover rounded-lg' />
                        </td>

                        <td className='px-2 py-2 sm:px-4 py-4 font-medium text-gray-900 whitespace-nowrap'> 
                            #{elem._id}
                            </td> 
                            <td className='py-2 px-2 sm:py-4 px-4'>
                                {new Date(elem.createdAt).toLocaleTimeString}
                            </td>
                            <td className='py-2 px-2 sm:py-4 px-4'>
                                {elem.shippingAddress ? `${elem.shippingAddress.city},${elem.shippingAddress.country}`:"N/A"}
                            </td>
                            <td className='py-2 px-2 sm:py-4 px-4'>
                                {
                                    elem.orderitems.length
                                }
                            </td>
                            <td className='py-2 px-2 sm:py-4 px-4'>
                                {
                                   ` ${elem.totalPrice}$`
                                }
                            </td>
                            <td className='py-2 px-2 sm:py-4 px-4'>
                               <span className={`${elem.isPaid?"bg-green-100 text-green-700":"bg-red-100 text-red-700"} px-2 py-2 rounded-full text-sm font-medium`}>
                                {
                                    elem.isPaid?"paid":"pending"

                                }
                                </span>
                            </td>

                    </tr>
                )
            })

        ):(
            <tr>
                <td colSpan={7} className='py-4 px-4 text--center text-gray-500'>
         U have no  orders 
                </td>

            </tr>
        )
    }

</tbody>
    </table>
</div>
</div>
      
    </>

  )
}

export default MyorderPage

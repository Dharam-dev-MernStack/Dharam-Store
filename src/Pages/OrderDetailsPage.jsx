import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

const OrderDetailsPage = () => {
    const { id } = useParams()
    const [orderdetails, setorderdetailes] = useState(null)

    useEffect(() => {
        const mockorderdetails = {
            _id: id,
            createdAt: new Date(),
            ispaid: true,
            isDelivered: true,
            paymentMethod: "Gpay",
            ShippingMethod: "Standard",
            ShippingAddress: { city: "Mumbai", coutry: "India" },
            orderitem: [
                {
                    productId: "1",
                    name: "Jacket",
                    price: 120,
                    quantity: 1,
                    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200&q=80"
                },
                {
                    productId: "2",
                    name: "Jacket",
                    price: 140,
                    quantity: 2,
                    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200&q=80"
                }
            ]
        }
        setorderdetailes(mockorderdetails)
    }, [id])

    if (!orderdetails) {
        return <p className="text-center mt-10">No order details found</p>
    }

    return (
        <div className="max-w-7xl mx-auto p-4 sm:p-6">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
                Order Details
            </h2>

            <div className='p-4 sm:p-6 rounded-lg border'>
                {/* Top Section - Order ID + Status */}
                <div className="flex flex-col sm:flex-row justify-between mb-8">
                    <div>
                        <h3 className='text-lg md:text-xl font-semibold'>
                            Order ID: #{orderdetails._id}
                        </h3>
                        <p className='text-gray-600'>
                            {new Date(orderdetails.createdAt).toLocaleDateString()}
                        </p>
                    </div>

                    <div className="flex flex-col items-start sm:items-end mt-4 sm:mt-0">
                        <span className={`${orderdetails.ispaid ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"} px-3 py-1 rounded-full text-sm font-medium mb-2`}>
                            {orderdetails.ispaid ? "Approved" : "Pending"}
                        </span>

                        <span className={`${orderdetails.isDelivered ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"} px-3 py-1 rounded-full text-sm font-medium mb-2`}>
                            {orderdetails.isDelivered ? "Delivered" : "Pending Delivery"}
                        </span>
                    </div>
                </div>

                {/* Payment + Shipping Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h4 className="text-lg font-semibold mb-2">Payment Info</h4>
                        <p>Payment Method: {orderdetails.paymentMethod}</p>
                        <p>Status: {orderdetails.ispaid ? "Paid" : "Unpaid"}</p>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-2">Shipping Info</h4>
                        <p>Shipping Method: {orderdetails.ShippingMethod}</p>
                        <p>Address: {`${orderdetails.ShippingAddress.city}, ${orderdetails.ShippingAddress.coutry}`}</p>
                    </div>
                </div>

                {/* Product List */}
                <div className="overflow-x-auto">
                    <h4 className="text-lg font-semibold mb-4">Products</h4>
                    <table className="min-w-full text-gray-600 mb-4">
                        <thead className='bg-gray-100'>
                            <tr>
                                <th className='py-2 px-4 text-left'>Name</th>
                                <th className='py-2 px-4 text-left'>Unit Price</th>
                                <th className='py-2 px-4 text-left'>Quantity</th>
                                <th className='py-2 px-4 text-left'>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orderdetails.orderitem.map((item) => (
                                <tr key={item.productId} className='border-b'>
                                    <td className='py-2 px-4 flex items-center'>
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-12 h-12 object-cover rounded-lg mr-4"
                                        />
                                        <Link to={`/product/${item.productId}`} className="text-blue-500 hover:underline">
                                            {item.name}
                                        </Link>
                                    </td>
                                    <td className='py-2 px-4'>${item.price}</td>
                                    <td className='py-2 px-4'>{item.quantity}</td>
                                    <td className='py-2 px-4'>${item.price * item.quantity}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
<Link to="/my-orders" className='text-blue-500 hover:underline'>Back to My Orders</Link>            </div>
        </div>
    )
}

export default OrderDetailsPage
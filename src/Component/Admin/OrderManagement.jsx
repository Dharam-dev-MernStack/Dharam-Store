import React, { useState } from 'react'

const OrderManagement = () => {
    const [orders, setOrders] = useState([
        {
            _id: 123123,
            user: { name: "Dharam" },
            totalPrice: 1234,
            status: "processing",
            address: "Mumbai, Maharashtra",
            date: "2026-08-10"
        },
        {
            _id: 123124,
            user: { name: "Priya" },
            totalPrice: 2499,
            status: "shipped",
            address: "Delhi",
            date: "2026-08-11"
        },
        {
            _id: 123125,
            user: { name: "Rahul" },
            totalPrice: 999,
            status: "delivered",
            address: "Pune, Maharashtra",
            date: "2026-08-12"
        }
    ])

    const handleStatusChange = (index, newStatus) => {
        const updatedOrders = orders.map((order, i) =>
            i === index ? { ...order, status: newStatus } : order
        )
        setOrders(updatedOrders)
    }

    const handleDelete = (index) => {
        setOrders(orders.filter((_, i) => i !== index))
    }

    const getStatusColor = (status) => {
        if (status === "processing") return "bg-yellow-100 text-yellow-800"
        if (status === "shipped") return "bg-blue-100 text-blue-800"
        if (status === "delivered") return "bg-green-100 text-green-800"
        if (status === "cancelled") return "bg-red-100 text-red-800"
        return "bg-gray-100 text-gray-800"
    }

    return (
        <div className="max-w-7xl mx-auto p-6">
            <h2 className='text-2xl font-bold mb-6'>Order Management</h2>

            {/* Order List */}
            <div className="p-6 rounded shadow">
                <h3 className='text-lg font-bold mb-4'>Order List</h3>
                <div className='overflow-x-auto'>
                    <table className='min-w-full text-left text-gray-500'>
                        <thead className='bg-gray-100 text-xs uppercase text-gray-700'>
                            <tr>
                                <th className='py-3 px-4'>Order Id</th>
                                <th className='py-3 px-4'>User</th>
                                <th className='py-3 px-4'>Total Price</th>
                                <th className='py-3 px-4'>Address</th>
                                <th className='py-3 px-4'>Date</th>
                                <th className='py-3 px-4'>Status</th>
                                <th className='py-3 px-4'>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.length > 0 ? orders.map((order, index) => (
                                <tr key={order._id} className='border-b hover:bg-gray-50'>
                                    <td className='p-4'>#{order._id}</td>
                                    <td className='p-4'>{order.user.name}</td>
                                    <td className='p-4'>₹{order.totalPrice}</td>
                                    <td className='p-4'>{order.address}</td>
                                    <td className='p-4'>{order.date}</td>
                                    <td className='p-4'>
                                        <select
                                            value={order.status}
                                            onChange={(e) => handleStatusChange(index, e.target.value)}
                                            className={`p-1 border rounded text-sm capitalize ${getStatusColor(order.status)}`}
                                        >
                                            <option value="processing">Processing</option>
                                            <option value="shipped">Shipped</option>
                                            <option value="delivered">Delivered</option>
                                            <option value="cancelled">Cancelled</option>
                                        </select>
                                    </td>
                                    <td className='p-4'>
                                        <button onClick={() => handleDelete(index)} className='bg-red-500 text-white py-1 px-3 rounded hover:bg-red-600'>Delete</button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={7} className='p-4 text-center text-gray-500'>No orders found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default OrderManagement
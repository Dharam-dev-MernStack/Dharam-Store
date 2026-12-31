import React, { useState } from 'react'

const ProductManagement = () => {
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        category: "Men",
        stock: "",
        description: "",
        image: ""
    })

    const [products, setProducts] = useState([
        {
            name: "T-Shirt",
            price: 499,
            category: "Men",
            stock: 20,
            description: "Cotton T-Shirt",
            image: "https://via.placeholder.com/50"
        }
    ])

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setProducts([...products, formData])
        setFormData({
            name: "",
            price: "",
            category: "Men",
            stock: "",
            description: "",
            image: ""
        })
    }

    const handleDelete = (index) => {
        setProducts(products.filter((_, i) => i !== index))
    }

    return (
        <div className="max-w-7xl mx-auto p-6">
            <h2 className='text-2xl font-bold mb-6'>Product Management</h2>

            {/* Add Product Form */}
            <div className="p-6 rounded shadow mb-6">
                <h3 className='text-lg font-bold mb-4'>Add New Product</h3>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className='block text-gray-700'>Product Name</label>
                        <input type="text" name='name' value={formData.name} onChange={handleChange} className='w-full p-2 border rounded' required />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="mb-4">
                            <label className='block text-gray-700'>Price</label>
                            <input type="number" name='price' value={formData.price} onChange={handleChange} className='w-full p-2 border rounded' required />
                        </div>
                        <div className="mb-4">
                            <label className='block text-gray-700'>Stock</label>
                            <input type="number" name='stock' value={formData.stock} onChange={handleChange} className='w-full p-2 border rounded' required />
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className='block text-gray-700'>Category</label>
                        <select name='category' value={formData.category} onChange={handleChange} className='w-full p-2 border rounded'>
                            <option value="Men">Men</option>
                            <option value="Women">Women</option>
                            <option value="Kids">Kids</option>
                        </select>
                    </div>

                    <div className="mb-4">
                        <label className='block text-gray-700'>Image URL</label>
                        <input type="text" name='image' value={formData.image} onChange={handleChange} className='w-full p-2 border rounded' placeholder='https://...' />
                    </div>

                    <div className="mb-4">
                        <label className='block text-gray-700'>Description</label>
                        <textarea name='description' value={formData.description} onChange={handleChange} className='w-full p-2 border rounded' rows="3" />
                    </div>

                    <button type='submit' className='bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600'>Add Product</button>
                </form>
            </div>

            {/* Product List */}
            <div className="p-6 rounded shadow">
                <h3 className='text-lg font-bold mb-4'>Product List</h3>
                <div className='overflow-x-auto'>
                    <table className='min-w-full text-left text-gray-500'>
                        <thead className='bg-gray-100 text-xs uppercase text-gray-700'>
                            <tr>
                                <th className='py-3 px-4'>Image</th>
                                <th className='py-3 px-4'>Name</th>
                                <th className='py-3 px-4'>Category</th>
                                <th className='py-3 px-4'>Price</th>
                                <th className='py-3 px-4'>Stock</th>
                                <th className='py-3 px-4'>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.length > 0 ? products.map((product, index) => (
                                <tr key={index} className='border-b hover:bg-gray-50'>
                                    <td className='p-4'>
                                        <img src={product.image} alt={product.name} className='w-12 h-12 object-cover rounded' />
                                    </td>
                                    <td className='p-4'>{product.name}</td>
                                    <td className='p-4'>{product.category}</td>
                                    <td className='p-4'>₹{product.price}</td>
                                    <td className='p-4'>{product.stock}</td>
                                    <td className='p-4'>
                                        <button onClick={() => handleDelete(index)} className='bg-red-500 text-white py-1 px-3 rounded hover:bg-red-600'>Delete</button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={6} className='p-4 text-center text-gray-500'>No products found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default ProductManagement
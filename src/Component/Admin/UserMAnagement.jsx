import React, { useState } from 'react'

const UserManagement = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "customer"
    })

    const [users, setUsers] = useState([
        {
            name: "Dharam",
            email: "d@gmail.com",
            role: "admin"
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
        setUsers([...users, { name: formData.name, email: formData.email, role: formData.role }])
        setFormData({
            name: "",
            email: "",
            password: "",
            role: "customer"
        })
    }

    const handleDelete = (index) => {
        const updatedUsers = users.filter((_, i) => i !== index)
        setUsers(updatedUsers)
    }

    return (
        <div className="max-w-7xl mx-auto p-6">
            <h2 className='text-2xl font-bold mb-6'>User Management</h2>

            {/* Add New User Form */}
            <div className="p-6 rounded shadow mb-6">
                <h3 className='text-lg font-bold mb-4'>Add new User</h3>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className='block text-gray-700'>Name</label>
                        <input type="text" name='name' value={formData.name} onChange={handleChange} className='w-full p-2 border rounded' required />
                    </div>
                    <div className="mb-4">
                        <label className='block text-gray-700'>Email</label>
                        <input type="email" name='email' value={formData.email} onChange={handleChange} className='w-full p-2 border rounded' required />
                    </div>
                    <div className="mb-4">
                        <label className='block text-gray-700'>Password</label>
                        <input type="password" name='password' value={formData.password} onChange={handleChange} className='w-full p-2 border rounded' required />
                    </div>
                    <div className="mb-4">
                        <label className='block text-gray-700'>Role</label>
                        <select name='role' value={formData.role} onChange={handleChange} className='w-full p-2 border rounded'>
                            <option value="customer">Customer</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>
                    <button type='submit' className='bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600'>Add User</button>
                </form>
            </div>

            {/* User List Shown Below */}
            <div className="p-6 rounded shadow">
                <h3 className='text-lg font-bold mb-4'>User List</h3>
                <div className='overflow-x-auto'>
                    <table className='min-w-full text-left text-gray-500'>
                        <thead className='bg-gray-100 text-xs uppercase text-gray-700'>
                            <tr>
                                <th className='py-3 px-4'>Name</th>
                                <th className='py-3 px-4'>Email</th>
                                <th className='py-3 px-4'>Role</th>
                                <th className='py-3 px-4'>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.length > 0 ? users.map((user, index) => (
                                <tr key={index} className='border-b hover:bg-gray-50'>
                                    <td className='p-4'>{user.name}</td>
                                    <td className='p-4'>{user.email}</td>
                                    <td className='p-4 capitalize'>{user.role}</td>
                                    <td className='p-4'>
                                        <button onClick={() => handleDelete(index)} className='bg-red-500 text-white py-1 px-3 rounded hover:bg-red-600'>Delete</button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={4} className='p-4 text-center text-gray-500'>No users found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default UserManagement
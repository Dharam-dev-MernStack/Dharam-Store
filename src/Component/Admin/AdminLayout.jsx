import React, { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import { Outlet } from 'react-router-dom'
import AdminSidebar from './AdminSidebar'

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev)
  }

  const closeSidebar = () => {
    setIsSidebarOpen(false)
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row relative">
      
      {/* Mobile top bar */}
      <div className="flex md:hidden p-4 bg-gray-900 text-white z-30 items-center">
        <button onClick={toggleSidebar} className="flex items-center gap-3" aria-label="Open menu">
          <FaBars size={24} />
          <h1 className="text-xl font-medium">Admin Dashboard</h1>
        </button>
      </div>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black bg-opacity-50 md:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <div
        className={`bg-gray-900 w-64 min-h-screen text-white fixed md:static top-0 left-0 h-full z-30 transform transition-transform duration-300 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0`}
      >
        {/* Close Button - only on mobile */}
        <div className="flex justify-between items-center p-4 md:hidden">
          <h1 className="text-xl font-semibold">DharamStore</h1>
          <button
            onClick={closeSidebar}
            className="p-2 hover:bg-gray-800 rounded-full"
            aria-label="Close menu"
          >
            <FaTimes size={20} />
          </button>
        </div>

        <AdminSidebar onLinkClick={closeSidebar} />
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 bg-gray-100 min-h-screen">
        <Outlet />
      </div>

    </div>
  )
}

export default AdminLayout
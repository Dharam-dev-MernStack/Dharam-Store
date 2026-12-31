import React, { useState } from 'react'
import { HiOutlineShoppingBag, HiOutlineUser } from 'react-icons/hi'
import { Link } from 'react-router-dom'
import Searchbar from './Searchbar'
import CardDrower from '../Layout/CardDrower'
import { IoMdClose, IoMdMenu } from 'react-icons/io'

const Navbaar = () => {
    const [draweropen, setdraweropen] = useState(false)
    const [navDrawerOpen, setnavDraweropen] = useState(false)
    const togglenavdrower = () => {
        setnavDraweropen(!navDrawerOpen)
    }
    const toggleCartDrower = () => {
        setdraweropen(!draweropen)
    }
    return (
        <>
            <nav className="container mx-auto flex items-center justify-between px-4 md:px-20 py-3">
                {/* LEFT: Hamburger + Logo */}
                <div className="flex items-center gap-4">
                    {/* 👇 YE MISSING THA - Hamburger Button */}
                    <button onClick={togglenavdrower} className="md:hidden block">
                        <IoMdMenu className='h-7 w-7 text-gray-700' />
                    </button>
                    <Link to="/" className="text-2xl font-medium">DharamStore</Link>
                </div>

                <div className="hidden md:flex space-x-6">
                    <Link to="/collections/all" className='text-gray-700 hover:text-black text-sm font-medium uppercase'>Men</Link>
                    <Link to="#" className='text-gray-700 hover:text-black text-sm font-medium uppercase'>Women</Link>
                    <Link to="#" className='text-gray-700 hover:text-black text-sm font-medium uppercase'>Top Wear</Link>
                    <Link to="#" className='text-gray-700 hover:text-black text-sm font-medium uppercase'>Bottom Wear</Link>
                </div>

                {/* right icons */}
                <div className="flex items-center space-x-4">
                    <Link to="/Admin" className='block bg-black px-2 rounded text-sm text-white' >Admin</Link>
                    <Link to="login" className='hover:text-black'><HiOutlineUser className='h-6 w-6 text-gray-700' /></Link>
                    <button onClick={toggleCartDrower} className='relative hover:text-black'>
                        <HiOutlineShoppingBag className='h-6 w-6 text-gray-700' />
                        <span className='absolute -top-1 -right-2 bg-amber-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center'>0</span>
                    </button>
                    <Searchbar />
                </div>
            </nav>

            <CardDrower draweropen={draweropen} togglecardrower={toggleCartDrower} />

            {/* Mobile Navigation Drawer */}
            <div
                className={`fixed top-0 left-0 w-3/4 sm:w-1/2 md:w-1/3 h-full bg-white shadow-lg transform transition-transform duration-300 z-50
                ${navDrawerOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
                <div className="flex justify-end p-4">
                    <button onClick={togglenavdrower} >
                        <IoMdClose className='h-6 w-6 text-gray-600' />
                    </button>
                </div>
                <div className="p-4">
                    <h2 className='text-xl font-semibold mb-4'>Menu</h2>
                    <Link to="/collections/all" onClick={togglenavdrower} className='block py-2 text-gray-600 hover:text-black'>Men</Link>
                    <Link to="#" onClick={togglenavdrower} className='block py-2 text-gray-600 hover:text-black'>Women</Link>
                    <Link to="#" onClick={togglenavdrower} className='block py-2 text-gray-600 hover:text-black'>Top Wear</Link>
                    <Link to="#" onClick={togglenavdrower} className='block py-2 text-gray-600 hover:text-black'>Bottom Wear</Link>
                </div>
            </div>
        </>
    )
}

export default Navbaar
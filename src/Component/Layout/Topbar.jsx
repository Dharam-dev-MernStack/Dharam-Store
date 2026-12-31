import React from 'react'
import { IoLogoInstagram } from 'react-icons/io'
import { TbBrandMeta } from "react-icons/tb" 
import { IoLogoLinkedin } from 'react-icons/io'
const Topbar = () => {
  return (
    <div className='bg-[#ea2e0e] text-white py-2 '>
<div className=" container mx-auto flex text-center justify-between px-2">
   <div className='hidden md:flex flex-wrap item-center gap-1 '>
    <a href="" className='hover:text-gray-300'>
         <TbBrandMeta className="h-5 w-5"/>
    </a>
     <a href="" className='hover:text-gray-300'>
         <IoLogoInstagram className="h-5 w-5"/>
    </a>
     <a href="https://linkedin.com/in/tumhara-username" 
     target="_blank" className='hover:text-gray-300'>
  <IoLogoLinkedin className="h-5 w-5" />
</a>
    </div> 
    <div className="text-sm text-center flex-grow">
      <span>we ship worldwide - Fast and reliable shipping</span>
    </div>
    <div className="hidden md:block text-sm">
      <a href="tel:+1234567890" className='hover:text-gray-300'>+91 9284366317</a>
    </div>
</div>
      
    </div>
  )
}

export default Topbar

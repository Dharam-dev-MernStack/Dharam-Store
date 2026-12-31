import React from 'react'
import { FiPhoneCall } from 'react-icons/fi'
import { IoLogoInstagram, IoLogoLinkedin } from 'react-icons/io'
import { TbBrandFacebook, TbBrandMeta } from 'react-icons/tb'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className='border-t py-6'>
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4 lg:px-8">
            <div>
                <h3 className="text-lg text-gray-800 mb-4">Newsletter</h3>
                <p className='text-gray-500 mb-4'>Be the first about new product
                    ,exclisive events,and online offers</p>
                <p className='font-medium text-sm text-gray-600 mb-6'>
                    Sign up and get 10% off on your first order    </p>

                    {/** newslettter form *******/}
                    <form className='flex'>
                        <input type="email" placeholder='enter your email' className='p-2 h-10 w-50 text-small border-t border-l border-b border-gray-300 rounded-l-md focus:outline-none focus:ring-2
                         focus:ring-gray-500 transition-all' 
                         required
                         />
                         <button type='Submit' className='bg-black text-white h-10 p-2 text-sm rounded hover:bg-gray-800 cursor-pointer transition-all'>Subscribe</button>
                    </form>
            </div>
            {/* shop links */}
            <div>
                <h3 className='text-lg text-gray-800 mb-4'>
                    Shop
                </h3>
                <ul className='space-y-2 text-gray-600'>
                    <li className='hover:text-gray-600 transition-colors'>
                        <Link to="#"> Men's Top wear</Link>
                    </li>
                      <li className='hover:text-gray-600 transition-colors'>
                        <Link to="#"> Women's Top wear</Link>
                    </li>
                      <li className='hover:text-gray-600 transition-colors'>
                        <Link to="#"> Men's Bottom wear</Link>
                    </li>
                      <li className='hover:text-gray-600 transition-colors'>
                        <Link to="#"> Women's Bottom wear</Link>
                    </li>
                </ul>
            </div>
            {/* Support Links  */}
             <div>
                <h3 className='text-lg text-gray-800 mb-4'>
                    Support
                </h3>
                <ul className='space-y-2 text-gray-600'>
                    <li className='hover:text-gray-600 transition-colors'>
                        <Link to="#"> Contact Us</Link>
                    </li>
                      <li className='hover:text-gray-600 transition-colors'>
                        <Link to="#"> About us</Link>
                    </li>
                      <li className='hover:text-gray-600 transition-colors'>
                        <Link to="#"> FAQs</Link>
                    </li>
                      <li className='hover:text-gray-600 transition-colors'>
                        <Link to="#"> Features</Link>
                    </li>
                </ul>
            </div>
            {/* follow US  */}
            <div>
                <h3 className="text-lg text-gray-800 mb-4 ml-3">Follow Us</h3>
                <div className="flex items-center gap-8 mb-6">
                    <a href="https://www.facebook.com"target='blank'rel='nopener noreferrer' className='hover:text-gray-300'>
                    <TbBrandFacebook className='h-8 w-8 text-blue-600 hover:bg-blue-200  '/>

                    </a>
                    <a href="https://www.instagram.com"target='blank'rel='nopener noreferrer' className='hover:text-gray-300'>
                    <IoLogoInstagram className='h-8 w-8 text-[#E1306C] hover:bg-[#eb96b2] '/>

                    </a>
                    <a href="https://www.linkdin.com"target='blank'rel='nopener noreferrer' className='hover:text-gray-300'>
                    <IoLogoLinkedin className='h-8 w-8 text-blue-600 hover:bg-blue-200  '/>

                    </a>

                </div>
                <p className='text-gray-500y-500'>Call Us</p>
                <p>
                    <FiPhoneCall className='m-2 inline-block'/>+91 9284366317
                </p>
            </div>


        </div>
        {/* footer botttom */}
        <div className="container mx-auto mt-6 px-4 lg:px-0 border-gray-200 pt-4">
            <p className='text-gray-500 text-sm tracking-tighter text-center'>
                © 2026, CompileTab, All Rights Reserved.
            </p>
        </div>
      

    </footer>
  )
}

export default Footer

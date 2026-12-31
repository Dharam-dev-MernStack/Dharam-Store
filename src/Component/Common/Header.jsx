import React from 'react'
import Topbar from '../Layout/Topbar'
import Navbaar from './Navbaar'

const Header = () => {
  return (
    <header className='border-b border-gray-200' >
        {/* topbar  */}
        <Topbar/>
        <Navbaar/>
        {/* navbar  */}
        {/* cart drawer  */}

      
    </header>
  )
}

export default Header

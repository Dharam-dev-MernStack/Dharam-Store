import React from 'react'
import Header from '../Common/Header'
import Footer from '../Common/Footer'
import { Outlet } from 'react-router-dom'

const UserLayout = () => {
  return (
    <>
    {/* header */}
    <Header/>
    <main>
      <Outlet/>
    </main>
   
    <Footer/>
    {/* main content  */}
    {/* footer  */}
    
    
    </>
  )
}

export default UserLayout

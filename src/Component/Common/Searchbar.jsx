import React, { useState } from 'react'
import { HiMagnifyingGlass } from 'react-icons/hi2'


const Searchbar = () => {
    const [searchterm,setsearchterm]=useState()
    const[isopen,setisopen]=useState(false)
    const handlesearchtoggle=()=>{
        setisopen(!isopen)
    }
  return (
    <div className={`flex items-center justify-center w-full transition-all duration-300 ${isopen?"absolute top-0 left-0 w-full bg-white h-24 z-50":"w-auto" }`}>
        {isopen?(
         <form className="relative flex w-full max-w-xl items-center justify-center">
  <div className="relative w-full">
    {/* Left Icon */}
    <HiMagnifyingGlass className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

    <input
      type="text"
      placeholder="Search"
      value={searchterm}
      onChange={(e) => setSearchterm(e.target.value)}
      className="w-full rounded-full border border-gray-200 bg-gray-100 py-3 pl-12 pr-14 text-[15px] text-gray-800 shadow-sm outline-none transition-all duration-300 placeholder:text-gray-500 hover:bg-white hover:shadow-md focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/15 focus:shadow-lg"
    />

    {/* Right Button */}
    <button
      type="submit"
      className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-amber-500 text-white shadow-md shadow-blue-500/30 transition-all duration-300 hover:scale-110 hover:bg-blue-700 active:scale-90"
    >
      <HiMagnifyingGlass className="h-5 w-5 cursor-pointer" />
    </button>
  </div>
</form>
        ):
       (
        <button onClick={handlesearchtoggle}>
            <HiMagnifyingGlass className='h-6 w-6 cursor-pointer'/>
        </button>
       )
        }
         
      
    </div>
  )
}

export default Searchbar

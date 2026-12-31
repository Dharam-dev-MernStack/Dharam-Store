import React from 'react'
import { useSearchParams } from 'react-router-dom'
 
const SortOption = () => {
  const [searchparams,setsearchparams]=useSearchParams();
  const handlesortchange=(e)=>{
const sortby = e.target.value;
searchparams.set("sortby",sortby)
setsearchparams(searchparams)
  }
  return (
    <>
      <div className="mb-4 flex items-center justify-end">
        <select 
        onChange={handlesortchange}
        value={searchparams.get("sortby")|| ""}
        className='border p-2 rounded-md focus:outline-none'
        name="" id="sort">
<option value="">Default</option>
<option value="Priceasc">LowToHigh</option>
<option value="Pricedec">HighToLow</option>
<option value="popularity">Popularity</option>
        </select>
      </div>
    </>
  )
}

export default SortOption

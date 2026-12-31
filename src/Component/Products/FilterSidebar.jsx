import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

const FilterSidebar = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filter, setFilter] = useState({
    category: "",
    gender: "",
    color: "",
    size: [],
    material: [],
    brand: [],
    minPrice: 0,
    maxPrice: 100
  })
  const [priceRange, setPriceRange] = useState([0, 100])

  const categories = ["top wear", "bottom-wear"]
  const colors = ["red", "blue", "yellow", "black", "white", "beige", "navy", "pink"]
  const sizes = ["XS", "S", "M", "L", "XL", "XXL"]
  const materials = ["cotton", "polyester", "silk", "linen", "denim", "wool"]
  const brands = ["urban threads", "modern fits", "street style", "beach breeze", "chicstyle"]
  const genders = ["male", "female"]

  useEffect(() => {
    const params = Object.fromEntries([...searchParams])
    setFilter({
      category: params.category || "",
      gender: params.gender || "",
      color: params.color || "",
      size: params.size ? params.size.split(",") : [],
      material: params.material ? params.material.split(",") : [],
      brand: params.brand ? params.brand.split(",") : [],
      minPrice: params.minPrice || 0,
      maxPrice: params.maxPrice || 100
    })
    setPriceRange([0, Number(params.maxPrice) || 100])
  }, [searchParams])

  const handleFilterChange = (e) => {
    const { name, value, checked, type } = e.target;
    let newFilter = { ...filter };

    if (type === "checkbox") {
      if (name === "size") {
        // Size - sirf ek select hoga
        if (checked) {
          newFilter[name] = [value];
        } else {
          newFilter[name] = [];
        }
      } else {
        if (checked) {
          newFilter[name] = [...newFilter[name], value];
        } else {
          newFilter[name] = newFilter[name].filter((item) => item !== value);
        }
      }
    } else {
      newFilter[name] = value;
    }

    setFilter(newFilter);
    updateURLParams(newFilter);
  }

  const handleColorClick = (color) => {
    const newFilter = { ...filter, color: filter.color === color ? "" : color };
    setFilter(newFilter);
    updateURLParams(newFilter);
  }

  const handlePriceChange = (e) => {
    const newPrice = Number(e.target.value);
    setPriceRange([0, newPrice]);
    const newFilter = { ...filter, maxPrice: newPrice };
    setFilter(newFilter);
    updateURLParams(newFilter);
  }

  const updateURLParams = (newFilter) => {
    const params = new URLSearchParams();
    Object.keys(newFilter).forEach((key) => {
      if (Array.isArray(newFilter[key]) && newFilter[key].length > 0) {
        params.append(key, newFilter[key].join(","));
      } else if (newFilter[key]) {
        params.append(key, newFilter[key]);
      }
    });
    setSearchParams(params);
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-medium text-gray-800 mb-4">Filter</h2>

      {/* Category */}
      <div className="mb-6">
        <label className='block text-gray-600 font-medium mb-2'>Category</label>
        {categories.map((category) => (
          <div key={category} className="flex items-center mb-1">
            <input type="radio" name="category" value={category}
              checked={filter.category === category}
              onChange={handleFilterChange}
              className='mr-2 w-4 h-4 text-blue-500 focus:ring-blue-400 border-gray-300' />
            <span className="text-gray-700 capitalize">{category}</span>
          </div>
        ))}
      </div>

      {/* Gender */}
      <div className="mb-6">
        <label className='block text-gray-600 font-medium mb-2'>Gender</label>
        {genders.map((gender) => (
          <div key={gender} className="flex items-center mb-1">
            <input type="radio" name="gender" value={gender}
              checked={filter.gender === gender}
              onChange={handleFilterChange}
              className='mr-2 w-4 h-4 text-blue-500 focus:ring-blue-400 border-gray-300' />
            <span className="text-gray-700 capitalize">{gender}</span>
          </div>
        ))}
      </div>

      {/* Color */}
      <div className="mb-6">
        <label className='block text-gray-600 font-medium mb-2'>Colors</label>
        <div className="flex flex-wrap gap-2">
          {colors.map((color) => (
            <button key={color} type="button"
              onClick={() => handleColorClick(color)}
              className={`w-8 h-8 rounded-full border cursor-pointer transition hover:scale-105 ${filter.color === color ? 'ring-2 ring-offset-2 ring-black border-black' : 'border-gray-300'}`}
              style={{ backgroundColor: color.toLowerCase() }} />
          ))}
        </div>
      </div>

      {/* Size - Checkbox dikhega, select 1 hi hoga */}
      <div className="mb-6">
        <label className='block text-gray-600 font-medium mb-2'>Size</label>
        {sizes.map((size) => (
          <div key={size} className="flex items-center mb-1">
            <input type="checkbox" value={size} name='size'
              checked={filter.size.includes(size)}
              onChange={handleFilterChange}
              className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300' />
            <span className='text-gray-600'>{size}</span>
          </div>
        ))}
      </div>

      {/* Material */}
      <div className="mb-6">
        <label className='block text-gray-600 font-medium mb-2'>Material</label>
        {materials.map((material) => (
          <div key={material} className="flex items-center mb-1">
            <input type="checkbox" name='material' value={material}
              checked={filter.material.includes(material)}
              onChange={handleFilterChange}
              className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300' />
            <span className='text-gray-600 capitalize'>{material}</span>
          </div>
        ))}
      </div>

      {/* Brand */}
      <div className="mb-6">
        <label className='block text-gray-600 font-medium mb-2'>Brands</label>
        {brands.map((brand) => (
          <div key={brand} className="flex items-center mb-1">
            <input type="checkbox" value={brand} name='brand'
              checked={filter.brand.includes(brand)}
              onChange={handleFilterChange}
              className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300' />
            <span className='text-gray-600 capitalize'>{brand}</span>
          </div>
        ))}
      </div>

      {/* Price Range */}
      <div className="mb-8">
        <label className='block text-gray-600 font-medium mb-2'>Price Range</label>
        <input type="range" name="maxPrice" min={0} max={100}
          value={priceRange[1]}
          onChange={handlePriceChange}
          className='w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer' />
        <div className="flex justify-between text-gray-600 mt-2">
          <span>$0</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>

    </div>
  )
}

export default FilterSidebar
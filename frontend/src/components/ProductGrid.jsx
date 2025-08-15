import React, { useEffect, useState } from 'react'
import { Check, Grid, List, Star, Filter, ListFilter } from 'lucide-react'
import SetFilter from '../components/ListFilter'
import { productsByNameApi } from '../services/ProductApi'
import { useNavigate } from 'react-router-dom'

const ProductGrid = ({ itemName }) => {
  const [viewMode, setViewMode] = useState("grid")
  const [currentPage, setCurrentPage] = useState(1)
  const [sortOption, setSortOption] = useState("Newest")
  const [sortOpen, setSortOpen] = useState(false)
  const [filterOpen, setFilterOpen] = useState(false)
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  // Fetch items
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await productsByNameApi(itemName);
        setItems(res.data);
      } catch (error) {
        console.error("Error: ", error);
      }
    }
    fetchItems()
  }, [])

  const itemsPerPage = viewMode === "grid" ? 9 : 6
  const optionsForSorting = ["Newest", "Oldest", "Price: Low to High", "Price: High to Low"]

  const StarRating = ({ rating, filled = false }) => (
    <div className='flex'>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`size-[18px] ${filled && star <= rating ? "fill-orange-400 text-orange-400" : "text-gray-400"}`}
        />
      ))}
    </div>
  )

  const totalPages = Math.ceil(items.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedData = items.slice(startIndex, startIndex + itemsPerPage)

  return (
    <div className='flex-1'>
      {/* Header */}
      <div className='bg-white p-2.5 flex flex-col md:flex-row justify-between items-center mb-4 rounded-md gap-2'>
        
        {/* Left: Items count */}
        <div className='md:block hidden'>
          <span className='text-base'>
            {items.length} items for <span className='font-semibold'>{itemName}</span>
          </span>
        </div>

        {/* Mobile Controls Row */}
        <div className='flex md:hidden w-full gap-2'>
          {/* Sort Dropdown */}
          <div className='relative flex-1'>
            <div
              onClick={() => setSortOpen(!sortOpen)}
              className='flex justify-between p-2.5 text-[13px] border-gray-300 border rounded-md cursor-pointer'
            >
              <p>{sortOption}</p>
              <span className='text-gray-500'><ListFilter /></span>
            </div>
            <div
              className={`absolute mt-1 left-0 bg-white rounded-md p-2 shadow-md text-[13px] w-full transition-all duration-300 ease-in-out origin-top
              ${sortOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}`}
            >
              {optionsForSorting.map((option) => (
                <button
                  key={option}
                  onClick={() => {
                    setSortOption(option)
                    setSortOpen(false)
                  }}
                  className='flex items-center gap-2 w-full px-3 py-2 hover:bg-gray-700 hover:text-white text-left'
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Filter Button */}
          <div className='relative'>
            <div
              onClick={() => setFilterOpen(!filterOpen)}
              className='flex justify-between p-2.5 text-[13px] border-gray-300 border rounded-md cursor-pointer w-[90px]'
            >
              <p>Filter</p>
              <span className='text-gray-500'><Filter /></span>
            </div>
            <div
              className={`absolute z-10 top-full right-0 mt-1 bg-white shadow-md rounded-md w-60
              transform transition-all duration-300 ease-in-out origin-top
              ${filterOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}`}
            >
              <SetFilter />
            </div>
          </div>

          {/* View Toggle */}
          <div className='border-b-gray-300 border rounded-md flex'>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 text-black ${viewMode === "grid" ? "bg-gray-200 border-gray-300 border-r" : "bg-white"}`}
            >
              <Grid className='w-4 h-4' />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 text-black ${viewMode === "list" ? "bg-gray-200 border-gray-300 border-l" : "bg-white"}`}
            >
              <List className='w-4 h-4' />
            </button>
          </div>
        </div>

        {/* Desktop Controls */}
        <div className='hidden md:flex gap-3 items-center'>
          <label htmlFor="verify" className='flex gap-2'>
            <input id='verify' type="checkbox" />
            <span className='text-base'>Verified Only</span>
          </label>
          <select className='p-2.5 text-base border border-b-gray-300 rounded-md'>
            <option value="">Featured</option>
          </select>
          <div className='border-b-gray-300 border rounded-md flex'>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2.5 text-black ${viewMode === "grid" ? "bg-gray-200 border-gray-300 border-r" : "bg-white"}`}
            >
              <Grid />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2.5 text-black ${viewMode === "list" ? "bg-gray-200 border-gray-300 border-l" : "bg-white"}`}
            >
              <List />
            </button>
          </div>
        </div>
      </div>

      {/* Product List */}
      <div>
        {viewMode === "list" ? (
          paginatedData.map((item, index) => (
            <div key={index} className='p-3 flex gap-5 md:h-[184px] items-start w-full md:items-center bg-white rounded-md mb-2.5'>
              <div className='md:max-w-[184px] w-[130px]'>
                <img src={`http://localhost:3000${item.images[0]}`} alt="" />
              </div>
              <div className='md:max-h-[184px] flex flex-col justify-between leading-4 md:leading-normal'>
                <p className='font-medium w-[184px] md:w-[395px] overflow-hidden text-nowrap'>{item.name}</p>
                <div>
                  <span className='font-semibold text-xl'>{item.price}</span>
                  <span className='font-semibold text-gray-500 ml-2 line-through'>99999</span>
                </div>
                <div className='flex items-center gap-5'>
                  <div className='flex items-center text-base'>
                    <StarRating rating={4} filled />
                    <span>7.5</span>
                  </div>
                  <ul className='flex md:list-disc md:gap-3 list-inside'>
                    <li className='text-gray-500'>154 Orders</li>
                    <li className='text-[#00B517] hidden md:block'>Free Shipping</li>
                  </ul>
                </div>
                <p className='md:hidden text-[#00B517]'>Free Shipping</p>
                <p className='md:block hidden text-gray-600 max-w-[607px]'>{item.description}</p>
                <div>
                  <button className='text-[#0D6EFD]' onClick={() => { navigate(`/product/${item._id}`) }}>View Details</button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
            {paginatedData.map((item, index) => (
              <div key={index} className='bg-white rounded-md p-3'>
                <img src={`http://localhost:3000${item.images[0]}`} alt='' className='w-full h-[180px] object-contain mb-2' />
                <p className='font-medium mb-1'>{item.name}</p>
                <div className='mb-1'>
                  <span className='font-semibold text-xl'>{item.price}</span>
                  <span className='font-semibold text-gray-500 ml-2 line-through'>$999999</span>
                </div>
                <div className='flex items-center gap-3 mb-1'>
                  <div className='flex items-center text-base'>
                    <StarRating rating={4} filled />
                    <span>7.5</span>
                  </div>
                  <span className='text-gray-500'>154 Orders</span>
                </div>
                <p className='text-[#00B517] mb-1'>Free Shipping</p>
                <button className='text-[#0D6EFD]' onClick={() => { navigate(`/product/${item._id}`) }}>View Details</button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className='flex justify-center mt-4 gap-2'>
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className='px-4 py-2 rounded bg-gray-200 disabled:opacity-50'
        >
          Prev
        </button>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-4 py-2 rounded ${currentPage === i + 1 ? 'bg-blue-500 text-white' : 'bg-gray-100'}`}
          >
            {i + 1}
          </button>
        ))}
        <button
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
          className='px-4 py-2 rounded bg-gray-200 disabled:opacity-50'
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default ProductGrid

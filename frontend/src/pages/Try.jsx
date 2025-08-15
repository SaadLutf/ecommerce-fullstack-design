import React from 'react'
import Navbar from '../components/Navbar'
import ListFilter from '../components/ListFilter'
import ProductGrid from '../components/ProductGrid'
import Subscribe from '../components/Subscribe'
import Footer from "../components/Footer"
const ItemList = () => {
  return (
    <div className=' space-y-4'>
     
        <Navbar />
    
      <div className='max-w-[1180px] w-full mx-auto mt-4 flex gap-[18px]'>
        <ListFilter />
        <ProductGrid />
      </div>
      <Subscribe />
      <Footer />
    </div>
  )
}

export default ItemList
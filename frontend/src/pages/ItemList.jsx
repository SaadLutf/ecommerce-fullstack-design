import React from 'react'
import Navbar from '../components/Navbar'
import ListFilter from '../components/ListFilter'
import ProductGrid from '../components/ProductGrid'
import Subscribe from '../components/Subscribe'
import Footer from "../components/Footer"
import { useParams } from 'react-router-dom'
const ItemList = () => {
  const {item}=useParams();
  const fullNav=true
  return (
    <div className=' space-y-4'>
      
     
        <div className='w-full bg-white'><Navbar fullNav={fullNav} /></div>
    
      <div className='max-w-[1180px] w-full mx-auto mt-4 flex gap-[18px]'>
        <div className='md:block hidden'><ListFilter /></div>
        <ProductGrid itemName={item} />
      </div>
      <Subscribe />
      <Footer />
    </div>
  )
}

export default ItemList
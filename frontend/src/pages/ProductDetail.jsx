import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import ProductContent from '../components/ProductContent';
import TabbedProductInfo from '../components/ProcuctDetailsInfo';
import RelatedProducts from '../components/RelatedProducts';
import Footer from "../components/Footer"
import { useParams } from 'react-router-dom';
import { ProductById } from '../services/ProductApi';
const ProductDetail = () => {
  const {id}=useParams();
  const [product, setProduct] = useState({});
  // getting product details
  useEffect(()=>{
    const fetch=async()=>{
     try {
       const res=await ProductById(id);
      console.log(res.data);
      setProduct(res.data)
     } catch (error) {
      console.error("Error: ",error);
     }
    }
    fetch();
  },[])
  return (
    <div className='space-y-5'>
      <div className='w-full bg-white'>
        <Navbar />
      </div>
      <ProductContent item={product} />
      <TabbedProductInfo />
      <RelatedProducts />
      <div className='max-w-[1180px] p-7.5 mx-auto h-30 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 rounded-md flex justify-between'>
        <div >
          <p className='text-white font-semibold text-2xl'>Super discount on more than 100 USD</p>
          <p className='text-white'>Have you ever finally just write dummy info</p>
        </div>
        <div>
          <button className='font-medium text-white bg-[#FF9017] px-4 py-2.5 rounded-md'>Shop Now</button>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default ProductDetail
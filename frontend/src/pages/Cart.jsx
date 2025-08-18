import React from 'react';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import CartComps from '../components/CartComps';
import SaveforLater from '../components/SaveForLater';
import Footer from '../components/Footer';

const Cart = () => {

  const fullNav = false
  const [reloadCart, setReloadCart] = useState(false);
  const reloadCartToggle = () => {

    setReloadCart(prev => !prev);
  };

  return (
    <div className='space-y-5'>
      <div className='w-full bg-white color  '>
        <Navbar fullNav={fullNav} />
      </div>
      <CartComps reload={reloadCart} />
      <SaveforLater reloadTrigger={reloadCartToggle}/>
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

export default Cart
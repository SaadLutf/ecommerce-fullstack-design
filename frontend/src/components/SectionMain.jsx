import React from 'react'
import Banner from "../assets/banner.png"
import { User } from 'lucide-react'
const SectionMain = () => {
  return (
    <div>
      <div className='max-w-[1180px] mx-auto md:flex max-h-[400px] h-[400px] items-center md:p-5 justify-between  rounded-md shadow-md bg-white hidden '>
        {/* catagories */}
        <div className='h-full hidden md:block'>
          <ul className='text-base text-gray-600 flex flex-col  justify-between h-full'>
            <li>
              Automobiles
            </li>
            <li>
              Clothes and Wear
            </li>
            <li>
              Home interiors
            </li>
            <li>
              Computer and tech
            </li>
            <li>
              Tools,equipments
            </li>
            <li>
              Sports and outdoor
            </li>
            <li>
              Animals and pets
            </li>
            <li>
              Machinery tools
            </li>
            <li>
              More category
            </li>
          </ul>
        </div>
        {/* banner */}
        <div>
          <div className='relative '>
          <img src={Banner} className='rounded-sm '  alt="" />
        <div className='absolute top-11 left-11 space-y-3'>
          <div >
            <p className=' text-3xl  '>Latest Trending</p>
          <h1 className=' text-3xl font-bold  '>Electronic Items</h1>
          </div>
          <button className='bg-white px-4 py-2 cursor-pointer rounded-md'>Learn More</button>
        </div>
        </div>
        </div>
        {/* promotions */}
        <div className='  max-w-60 h-full md:flex flex-col justify-between hidden'>
          {/* login */}
          <div className='bg-[#E3F0FF] p-4 rounded-md space-y-1'>
            <div className='flex gap-2 items-center justify-between '>
              <div className='size-12   rounded-full bg-[#91B1E7] flex justify-center items-center text-white '>
                <User size={25}/>
              </div>
              <span className='text-base leading-none'>Hi, user lets get started </span>
            </div>
            <button className='bg-gradient-to-b from-[#127FFF] py-1 rounded-md to-[#0067FF] w-full text-white text-sm'>Join Now</button>
            <button className='bg-white text-[#0D6EFD] py-1 rounded-md w-full border-gray-300 border text-sm'>Login</button>
          </div>
          {/* offer */}
        <div className='bg-[#F38332] text-base text-white p-4 rounded-md'>
          Get US $10 off with a new supplier
        </div>
        <div className='bg-[#55BDC3] text-base text-white p-4 rounded-md'>
          Send quotes with supplier preferences
        </div>
        </div>
      </div>
      <div className='md:hidden mx-auto w-fit'>
          <div className='relative  '>
          <img src={Banner} className='rounded-sm '  alt="" />
        <div className='absolute top-11 left-11 space-y-3'>
          <div >
            <p className=' text-3xl  '>Latest Trending</p>
          <h1 className=' text-3xl font-bold  '>Electronic Items</h1>
          </div>
          <button className='bg-white px-4 py-2 rounded-md'>Learn More</button>
        </div>
        </div>
        </div>
    </div>
  )
}

export default SectionMain
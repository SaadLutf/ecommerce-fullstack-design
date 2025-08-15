import React from 'react'
import img from "../assets/sectionInquiryBg.png"

const SectionInquiry = () => {
  return (
    <div>
      <div
        className="max-w-[1180px] mx-auto shadow-md md:h-[400px] overflow-hidden bg-cover bg-no-repeat bg-center md:flex md:justify-between p-10 rounded-md space-y-4"
        style={{
          backgroundImage: `linear-gradient(-74deg, rgba(0, 209, 255, 0.9), rgba(44, 124, 241, 0.7)), url(${img})`,
        }}
      > 
        <div className='w-[440px]'>
            <h1 className='text-white text-3xl font-semibold'>An easy way to send requests to all suppliers</h1>
            <p className='text-white text-base'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat ea quasi cum non minima? Voluptates repudiandae ratione magnam voluptatibus unde! Veniam?
            </p>
        </div>
        {/* form */}
        <div className=' w-[491px] h-[346px] bg-white p-5 rounded-md space-y-5 hidden md:block'>
        <h1 className='font-semibold text-xl'>Send quote to suppliers</h1>
        <p className='w-full border-gray-300 border rounded-md p-1'>What do you need?</p>
        <textarea 
        className='bg-white border border-gray-300 w-full p-1 h-18 rounded-md '
        placeholder='Type more details'
        />
        <div className='flex items-center gap-3'>
           <label htmlFor="pcs" className='max-w-50 w-full border-gray-300 border rounded-md p-2'>Quantity</label>
           <select id="pcs" className='p-2 rounded-md border border-gray-300'>
            <option value="">PCs</option>
           </select>
        </div>
        <button className='bg-gradient-to-b from-[#127FFF] to-[#0067FF] py-2 px-4 rounded-md   text-white text-sm'>Send inquiry</button>
        </div>
        <button className='bg-gradient-to-b from-[#127FFF] md:hidden py-2 px-4 rounded-md to-[#0067FF]  text-white text-sm'>Send inquiry</button>
      </div>
    </div>
  )
}

export default SectionInquiry

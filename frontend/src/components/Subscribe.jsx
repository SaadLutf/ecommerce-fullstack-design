import React from 'react'
import { Mail } from 'lucide-react'
const Subscribe = () => {
    return (
        <div className='p-10 bg-gray-200'>
            <div >
                <h1 className='text-xl font-semibold text-center mb-3'>Subscribe on our newsletter</h1>
                <p className='text-base text-gray-800 text-center mb-3'>Get daily news on upcoming offers from many suppliers all oper the world</p>
            </div>
            <div className='flex mx-auto w-fit gap-2'>
                <div className='max-w-[274px]  bg-white border border-gray-300 flex items-center p-1 rounded-md'>
                    <Mail color=" gray " />

                    <input type="text" className='w-full p-1' placeholder='Email' />
                </div>
                <button className='bg-gradient-to-b from-[#127FFF] py-2 px-4 rounded-md to-[#0067FF]  text-white text-base font-medium'>Subscribe</button>
            </div>
        </div>
    )
}

export default Subscribe
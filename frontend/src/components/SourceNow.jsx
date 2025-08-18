import React from 'react'
import img from "../assets/Bg-source-img.png"
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SourceNow = ({ title, items }) => {
    const navigate=useNavigate();
    if (!items || items.length === 0) {
        return null;
    }

    return (
        <div>
            <div className='max-w-[1180px] rounded-md shadow-md bg-white mx-auto md:flex md:justify-between'>
                {/* Source Image - Desktop */}
                <div
                    className="md:w-72 w-full h-60 md:h-auto bg-cover bg-left hidden md:block p-5 bg-[#FFE8BA]"
                    style={{ backgroundImage: `url(${img})`, transform: 'scaleX(-1)' }}
                >
                    <div className='space-y-3' style={{ transform: 'scaleX(-1)' }}>
                        <h1 className='text-xl font-semibold max-w-40'>{title}</h1>
                        <button className='bg-white rounded-md px-4 py-2 text-base'>Source Now</button>
                    </div>
                </div>

                {/* Mobile Title */}
                <div className='p-4 md:hidden'>
                    <h1 className='text-xl font-semibold'>{title}</h1>
                </div>

                {/* Items */}
                <div className='flex md:grid md:grid-rows-2 md:grid-flow-col overflow-x-auto md:flex-1 '>
                    {items.map((item, index) => (
                        <div key={index} className="shrink-0 md:w-56 border border-gray-200" onClick={()=>{navigate(`/product/${item._id}`)}}>
                            {/* Desktop layout */}
                            <div className='hidden md:block p-4'>
                                <p className='text-base'>{item.name}</p>
                                <div className='flex justify-between items-center'>
                                    <p className='text-[13px] text-gray-500'>{item.price}</p>
                                    <img src={`http://localhost:3000${item.images[0]}`} alt={item.name} width={70} />
                                </div>
                            </div>

                            {/* Mobile layout */}
                            <div className='flex flex-col items-center md:hidden p-4 w-36'>
                                <img src={item.img} alt={item.name} width={59} />
                                <p className='text-base text-center'>{item.name}</p>
                                <p className='text-[13px] text-gray-500'>{item.price}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Source Now Button (Mobile) */}
                <div>
                    <a href="" className='md:hidden p-3 text-base font-medium text-[#0D6EFD] flex gap-1.5 items-center'>
                        Source Now <ArrowRight />
                    </a>
                </div>
            </div>
        </div>
    );
}

export default SourceNow;

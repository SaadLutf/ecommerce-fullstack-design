import React from 'react'

const Deals = () => {
    const products = [
        {
            name: "Smart watches",
            image: "/uploads/watch.jpg",
            discount: "-25%",
        },
        {
            name: "Laptops",
            image: "/uploads/laptop.jpg",
            discount: "-15%",
        },
        {
            name: "GoPro cameras",
            image: "/uploads/camera.jpg",
            discount: "-40%",
        },
        {
            name: "Headphones",
            image: "/uploads/headphones.jpg",
            discount: "-25%",
        },
        {
            name: "Canon cameras",
            image: "/uploads/phone.jpg",
            discount: "-25%",
        },
       
    ];
    return (
        <div>
            <div className='max-w-[1180px]  rounded-md shadow-md bg-white mx-auto p-1 md:flex  md:justify-between'>
                {/* timer */}
                <div className='md:max-w-72 w-full md:space-y-3 md:p-5 p-4 md:block flex justify-between'>
                    <div>
                        <h1 className=' text-xl font-semibold '>Deals and offers</h1>
                        <p className='text-base text-gray-500'>Hygiene equipments</p>
                    </div>
                    <div className="flex space-x-2 mb-4 text-white text-center  w-fit h-fit">
                        <div className="bg-[#606060] text-white px-2 py-1 rounded text-base  size-12 ">
                            <span className='font-bold'>04</span>
                            <p className='text-[12px]'>Days</p>
                        </div>
                        <div className="bg-[#606060] px-2 py-1 rounded text-base  size-12"><span className='font-bold'>13</span>
                            <p className='text-[12px]'>Hour</p>  </div>
                        <div className="bg-[#606060] px-2 py-01 rounded text-base size-12"><span className='font-bold'>41</span>
                            <p className='text-[12px]'>Min</p>
                        </div>
                        <div className="bg-[#606060] px-2 py-1 rounded text-base size-12"><span className='font-bold'>33</span>
                            <p className='text-[12px]'>Sec</p>
                        </div>
                    </div>
                </div>
                {/* items */}
                <div className='flex overflow-x-auto overflow-y-hidden'>
                    {products.map((item, index) => {
                        return (
                            <div key={index} className=''>
                                <div className='min-w-40 w-full h-full border-l border-gray-200 flex flex-col gap-3 p-2 items-center '>

                                    <img src={item.image} alt="image" className='h-[110px]' />
                                    <p className='text-base'>
                                        {item.name}
                                    </p>
                                    <span className='bg-[#FFE3E3] w-fit px-2 rounded-4xl text-[#EB001B] text-sm font-medium'>{item.discount}</span>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default Deals
import React from 'react'
import { Search } from 'lucide-react'
const Services = () => {
    const dummyData = [
        {
            image: "/uploads/bg-image.png",
            service: " Source from industry hubs"
        },
        {
            image: "/uploads/bg-image.png",
            service: " Source from industry hubs"
        },
        {
            image: "/uploads/bg-image.png",
            service: " Source from industry hubs"
        },
        {
            image: "/uploads/bg-image.png",
            service: " Source from industry hubs"
        },
    ]
    return (
        <div>
            <div className='max-w-[1180px] mx-auto space-y-3'>
                <h1 className='font-semibold text-2xl'>Our extra services</h1>
                <div className='w-full flex overflow-x-auto md:justify-between md:gap-0 gap-3'>
                    {dummyData.map((item,index)=>{
                        return(
                            <div className='bg-white rounded-md h-[200px] w-[280px] min-w-[280px] border-gray-200 border'>
                        <div className=' h-[120px] bg-black relative rounded-tl-md rounded-tr-md'>
                            <img src={item.image} alt="" className='w-full h-full object-cover rounded-tl-md rounded-tr-md  ' />
                            <div className=' absolute right-5 bottom-[-24px] size-[55px] bg-[#D1E7FF] flex justify-center items-center border border-white rounded-full'>
                                <Search />
                            </div>
                        </div>
                        <p className='text-base font-medium mt-4 ml-5'>{item.service}</p>
                    </div>
                        )
                    })}


                </div>
            </div>
        </div>
    )
}

export default Services
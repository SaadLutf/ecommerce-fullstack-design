import React from 'react'
import { useEffect, useState } from 'react'
import { ShoppingCart } from 'lucide-react'
import { addToLocalCart } from '../utils/localcart'
import { addToCartApi } from '../services/CartApis'
import { getFeaturedProducts } from '../services/ProductApi'
import { getAllProducts } from '../services/ProductApi'
const SaveforLater = ({reloadTrigger}) => {
    const token = localStorage.getItem('authToken') || null;
    const [data, setData] = useState([])
   useEffect(() => {
       const fetch = async () => {
         try {
           const res = await getFeaturedProducts(); // ✅ Await here
           console.log(res.data);
           setData(res.data.featuredProducts);
         } catch (error) {
           console.error("error: ", error);
         }
       };
       fetch();
     }, []);
    useEffect(() => {
        console.log(data);
    }, [data])
    //  add to cart 
    const addToCart =async(item,id) => {
        {
            if (!token) {
                addToLocalCart(item)
                reloadTrigger();
                return
            }
           try {
            const res=await addToCartApi(token,id )
            reloadTrigger();
           } catch (error) {
            console.error(error);
           }
        }
    }
    return (
        <div>
            <div className='max-w-[1180px] mx-auto bg-white p-5 w-full '>
                <h1 className='font-semibold text-2xl mb-5'>Saved for later</h1>
                <div className='md:flex block   gap-5 justify-items-center md:overflow-x-auto space-y-2 w-full'>
                    {data.map((item, index) => {
                        return (
                            <div className='w-full' key={index} >
                                {/* items */}
                                <div className=' bg-white  space-y-2.5 md:block flex gap-3 border border-gray-300 rounded-md md:border-0 md:p-0 p-3.5'>
                                    <div className=' md:w-[270px] md:h-[240px] md:bg-[#EEEEEE] flex justify-center items-center'>
                                        <img src={`http://localhost:3000${item.images[0]}`} alt={item.name} className='w-[78px] md:w-[194px]' />
                                    </div>
                                    <div>
                                        <p className='text-base font-medium break-words leading-tight md:text-black text-gray-500'>{item.name}</p>
                                        <p className='text-base text-black md:text-gray-500'>{item.price}</p>
                                        <div className='flex gap-3'>
                                            <button className='flex font-medium gap-2 md:text-base text-sm text-[#0D6EFD] border border-gray-300 rounded-md md:py-2.5 md:px-4  py-1.5 px-2.5'
                                            onClick={() => addToCart(item, item._id)}
                                           ><ShoppingCart className='md:block hidden' /> <span>Move to cart</span> </button>
                                            <button className='flex font-medium gap-2 md:text-base text-sm text-[#FA3434] border border-gray-300 rounded-md md:py-2.5 md:px-4 py-1.5 px-2.5'><ShoppingCart className='md:block hidden' /> <span>Remove</span> </button>
                                        </div>
                                    </div>
                                </div>


                            </div>
                        )
                    })}
                </div>
            </div>
        </div >

    )
}

export default SaveforLater
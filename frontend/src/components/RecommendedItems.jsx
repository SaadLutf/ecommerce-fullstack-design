import React, { useEffect, useState } from 'react';
import { getFeaturedProducts } from '../services/ProductApi';
import { useNavigate } from 'react-router-dom';
const RecommendedItems = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getFeaturedProducts(); // ✅ Await here
        console.log(res.data);
        setFeaturedProducts(res.data.featuredProducts);
      } catch (error) {
        console.error("error: ", error);
      }
    };
    fetch();
  }, []);

  return (
    <div >
      <div className='max-w-[1180px] mx-auto'>
        <h1 className='font-semibold text-2xl mb-5'>Recommended Items</h1>
        <div className='flex md:grid md:grid-rows-2 md:grid-flow-col justify-items-center overflow-x-auto md:flex-1 md:h-[696px] w-full'>
          {featuredProducts.map((item, index) => (
            <div className='shrink-0' key={index} onClick={() => { navigate(`/product/${item._id}`) }}> {/* ✅ Add key */}
              {/* Desktop Card */}
              <div className='bg-white hidden md:block md:w-55 md:h-[310px] space-y-4 border border-gray-200 rounded-md'>
                <div className='p-6'>
                  <img src={`http://localhost:3000${item.images[0]}`} alt="" width={150} className='mx-auto' />
                </div>
                <div className='pl-4 pb-0'>
                  <h1 className='text-base font-medium'>${item.price}</h1>
                  <p className='text-base text-gray-500'>{item.name}</p>
                  <p className='text-base text-gray-500'>details</p>
                </div>
              </div>

              {/* Mobile Card */}
              <div className='flex flex-col bg-white items-center text-center md:hidden h-40 p-4 w-36 min-w-36 max-w-36 rounded-md border border-gray-200'>
                <img src={`http://localhost:3000${item.images[0]}`} width={59} />
                <p className='text-base font-medium break-words leading-tight'>{item.name}</p>
                <p className='text-sm text-gray-500'>{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecommendedItems;

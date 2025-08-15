import React from 'react'

const RelatedProducts = () => {
  const dummyData = [
    { name: "Soft chairs", price: "From USD 19", img: "/uploads/camera.jpg" },
    { name: "Sofa & chair", price: "From USD 19", img: "/uploads/headphones.jpg" },
    { name: "Kitchen dishes", price: "From USD 19", img: "/uploads/laptop.jpg" },
    { name: "Smart watches", price: "From USD 19", img: "/uploads/watch.jpg" },
    { name: "Kitchen mixer", price: "From USD 100", img: "/uploads/laptop.jpg" },
    { name: "Blenders", price: "From USD 39", img: "/uploads/phone.jpg" },
    { name: "Home appliance", price: "From USD 19", img: "/uploads/laptop.jpg" },
    { name: "Coffee maker", price: "From USD 10", img: "/uploads/laptop.jpg" },
    { name: "Coffee maker", price: "From USD 10", img: "/uploads/laptop.jpg" },
    { name: "Coffee maker", price: "From USD 10", img: "/uploads/laptop.jpg" },
  ]
  return (
    <div>
      <div className='max-w-[1180px] mx-auto'>
        <h1 className='font-semibold text-2xl mb-5'>Related Items</h1>
        <div className='flex   gap-5 justify-items-center overflow-x-auto  w-full'>
          {dummyData.map((item, index) => {
            return (
              <div className='shrink-0'>



                <div className='flex flex-col  bg-white items-center text-center w-[172px] p-4   rounded-md border border-gray-200'>
                  <div className='p-3 bg-[#EEEEEE]'>
                    <img src={item.img} alt={item.name} width={130} />
                  </div>
                  <p className='text-base font-medium break-words leading-tight'>{item.name}</p>
                  <p className='text-sm text-gray-500'>{item.price}</p>
                </div>


              </div>
            )
          })}
        </div>
      </div>
    </div >

  )
}

export default RelatedProducts
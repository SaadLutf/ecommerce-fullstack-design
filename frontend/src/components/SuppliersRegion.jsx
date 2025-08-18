import React from 'react'
import Flag from 'react-world-flags'
const SuppliersRegion = () => {
    const dummyData = [
        {
            code: "US",
            Cname: "America",
            Sname: "Shopname"
        },
        {
            code: "US",
            Cname: "America",
            Sname: "Shopname"
        },
        {
            code: "US",
            Cname: "America",
            Sname: "Shopname"
        },
        {
            code: "US",
            Cname: "America",
            Sname: "Shopname"
        },
        {
            code: "US",
            Cname: "America",
            Sname: "Shopname"
        },
        {
            code: "US",
            Cname: "America",
            Sname: "Shopname"
        },
        {
            code: "US",
            Cname: "America",
            Sname: "Shopname"
        },
        {
            code: "US",
            Cname: "America",
            Sname: "Shopname"
        },
        {
            code: "US",
            Cname: "America",
            Sname: "Shopname"
        },
        {
            code: "US",
            Cname: "America",
            Sname: "Shopname"
        },
    ]
    return (
        <div>
            <div className='w-full max-w-[1180px] mx-auto space-y-3'>
                <h1 className='text-2xl font-semibold'>Suppliers by region</h1>
                <div className='w-full grid grid-rows-2 grid-flow-col overflow-x-auto'>
                    {dummyData.map((item,index)=>{
                        return(
                            <div className='w-55 flex items-center gap-3 h-9'>
                        <Flag code={item.code} style={{ width: 28, height: 20 }} />
                        <div className='leading-tight'>
                            <p className='text-base'>{item.Cname}</p>
                            <p className='text-gray-500 text-[13px]'>{item.Sname}</p>
                        </div>
                    </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default SuppliersRegion      
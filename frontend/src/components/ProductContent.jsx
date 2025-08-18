import React, { useEffect, useState } from 'react';
import { Star, Check, Shield, FileText, Globe, PackageCheck } from 'lucide-react';

const ProductContent = ({ item }) => {
    const [selectedImage, setSelectedImage] = useState(0);
    const [images, setImages] = useState([]);

    // Load images safely when item changes
    useEffect(() => {
        if (item?.images && item.images.length > 0) {
            setImages(item.images);
            setSelectedImage(0); // store index, not URL
        } else {
            setImages([]);
        }
    }, [item]);

    const StarRating = ({ rating, filled = false }) => (
        <div className='flex'>
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    className={`size-[18px] ${filled && star <= rating
                        ? "fill-orange-400 text-orange-400"
                        : "text-gray-400"
                        }`}
                />
            ))}
        </div>
    );

    return (
        <div className="w-full">
            <div className='max-w-[1180px] max-h-[580px] mx-auto bg-white rounded-md p-3 md:p-5 flex flex-col lg:flex-row gap-4 lg:gap-6 overflow-hidden'>

                {/* Image Section */}
                <div className="w-full lg:w-auto flex-shrink-0 lg:max-w-[380px] ">
                    {/* Main Image */}
                    <div className='p-3 md:p-4 border border-[#DEE2E7] rounded-md'>
                        <img
                            src={images.length > 0
                                ? `http://localhost:3000${images[selectedImage]}`
                                : '/fallback-image.jpg'}
                            alt="Product"
                            className="w-full max-w-[300px] lg:max-w-[345px] mx-auto h-auto max-h-[300px] object-cover"
                        />
                    </div>

                    {/* Image Gallery */}
                    {images.length > 1 && (
                        <div className='w-full flex justify-center lg:justify-between mt-3 md:mt-4 gap-2 overflow-x-auto'>
                            <div className="flex gap-2 min-w-fit">
                                {images.map((image, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImage(index)}
                                        className={`flex-shrink-0 aspect-square size-10 md:size-12 bg-gray-100 rounded-lg overflow-hidden border-2 transition-colors ${selectedImage === index
                                            ? 'border-blue-500'
                                            : 'border-transparent hover:border-gray-300'
                                            }`}
                                    >
                                        <img
                                            src={`http://localhost:3000${image}`}
                                            alt={`Product view ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Info Section */}
                <div className='flex-1 min-w-0'>
                    {/* Stock Status */}
                    <div className='text-[#00B517] md:flex gap-2 items-center mb-3 hidden'>
                        <Check className="size-5" />
                        <span>In Stock</span>
                    </div>

                    {/* Product Title */}
                    <h1 className='font-semibold text-lg md:text-xl mb-3 lg:mb-4 line-clamp-2'>
                        {item?.name || "Unnamed Product"}
                    </h1>

                    {/* Rating */}
                    <div className='flex flex-wrap items-center gap-3 mb-4 lg:mb-6'>
                        <StarRating rating={4} filled />
                        <span className='text-[#FF9017] font-medium'>9.3</span>

                        {/* Reviews */}
                        <div className='flex items-center gap-1 text-gray-500 text-sm'>
                            <FileText className='size-4' />
                            <span>32 reviews</span>
                        </div>

                        {/* Sold */}
                        <div className='flex items-center gap-1 text-gray-500 text-sm'>
                            <PackageCheck className='size-4' />
                            <span>154 sold</span>
                        </div>
                    </div>

                    {/* Pricing desktop */}
                    <div className='bg-[#FFF0DF] md:block hidden rounded-md mb-4 lg:mb-6'>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-3 lg:p-4">
                            <div className="text-center sm:text-left">
                                <div className="text-red-500 text-lg lg:text-xl font-bold">$98.00</div>
                                <div className="text-gray-500 text-xs lg:text-sm">50-100 pcs</div>
                            </div>
                            <div className='sm:border-x border-gray-300 sm:px-4 text-center'>
                                <div className="text-gray-900 text-lg lg:text-xl font-bold">$90.00</div>
                                <div className="text-gray-500 text-xs lg:text-sm">100-700 pcs</div>
                            </div>
                            <div className="text-center sm:text-right">
                                <div className="text-gray-900 text-lg lg:text-xl font-bold">$78.00</div>
                                <div className="text-gray-500 text-xs lg:text-sm">700+ pcs</div>
                            </div>
                        </div>
                    </div>

                    {/* Pricing mobile */}
                    <div className='flex md:hidden gap-2 mb-3'>
                        <span className='text-[#FA3434] font-semibold'>$98.00</span>
                        <span className='text-gray-500 text-sm'>(50-100 pcs)</span>
                    </div>

                    {/* Inquiry button for mobile */}
                    <button className="w-full block md:hidden bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-md font-medium transition-colors mb-4">
                        Send inquiry
                    </button>

                    {/* Product Details */}
                    <div className="space-y-2 lg:space-y-3 mb-4 lg:mb-6">
                        {[
                            { label: 'Price:', value: 'Negotiable' },
                            { label: 'Type:', value: 'Classic shoes' },
                            { label: 'Material:', value: 'Plastic material' },
                            { label: 'Design:', value: 'Modern nice' },
                            { label: 'Customization:', value: 'Customized logo and design custom packages' },
                            { label: 'Protection:', value: 'Refund Policy' },
                            { label: 'Warranty:', value: '2 years full warranty' },
                        ].map((detail, index) => (
                            <div key={index} className="flex flex-col sm:flex-row sm:justify-between py-2 border-b border-gray-200 last:border-b-0">
                                <span className="text-gray-500 mb-1 sm:mb-0 font-medium text-sm">{detail.label}</span>
                                <span className="text-gray-900 sm:text-right max-w-[200px] text-sm break-words">{detail.value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Seller Info */}
                <div className='w-full lg:w-[280px] p-3 lg:p-4 border border-[#DEE2E7] rounded-md h-fit flex-shrink-0'>
                    <div className='flex gap-2 mb-3'>
                        <div className='size-10 bg-[#C6F3F1] text-[24px] text-[#4CA7A7] font-semibold flex justify-center items-center rounded-lg flex-shrink-0'>
                            R
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs text-gray-500">Supplier</p>
                            <p className="font-medium text-sm break-words">Guanjoi Trading LLC</p>
                        </div>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-5 h-4 bg-black rounded-sm flex items-center justify-center flex-shrink-0">
                            <span className="text-yellow-400 text-xs font-bold">DE</span>
                        </div>
                        <span className="text-sm text-gray-600">Germany, Berlin</span>
                    </div>

                    {/* Verified Seller */}
                    <div className="flex items-center gap-2 mb-2">
                        <Shield className="w-4 h-4 text-gray-500 flex-shrink-0" />
                        <span className="text-sm text-gray-600">Verified Seller</span>
                    </div>

                    {/* Worldwide Shipping */}
                    <div className="flex items-center gap-2 mb-4">
                        <Globe className="w-4 h-4 text-gray-500 flex-shrink-0" />
                        <span className="text-sm text-gray-600">Worldwide shipping</span>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-2">
                        <button className="w-full md:block hidden bg-blue-500 hover:bg-blue-600 text-white py-2.5 px-4 rounded-md font-medium transition-colors text-sm">
                            Send inquiry
                        </button>
                        <button className="w-full text-blue-500 border border-gray-300 rounded-md hover:text-blue-600 hover:border-blue-300 py-2 px-4 font-medium transition-colors text-sm">
                            Seller's profile
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductContent;

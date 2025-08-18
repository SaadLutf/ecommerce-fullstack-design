import React, { useState } from 'react';
import { ChevronDown,Star } from 'lucide-react';
import './slider.css';

const ListFilter = () => {
  const [maxRange, setMaxRange] = useState(10000);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(maxRange);
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    brands: true,
    features: true,
    priceFilter: true,
    conditions:true,
    ratings:true
  });

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const brands = ['Samsung', 'Apple', 'Huawei', 'Pocco', 'Lenovo'];
  const features = ['Metallic', 'Plastic cover', '8GB Ram', 'Super power', 'Large Memory'];
  const conditions = ['Any', 'Refurbished', 'Brand new', 'Old items'];

  const StarRating=({rating,filled=false})=>(
    <div className='flex'>
      {[1,2,3,4,5].map((star)=>(
        <Star key={star}
        className={`size-[18px] ${filled&& star<=rating?"fill-orange-400 text-orange-400":"text-gray-400"}`}
         />

      ))}
    </div>
  )
  return (
    <div className="w-60  md:block ">
      {/* Category */}
      <div className="border-t border-gray-300 py-3">
        <h3
          className="py-2 font-semibold mb-3 flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection('category')}
        >
          Category
          <ChevronDown
            className={`w-4 h-4 transition-transform ${expandedSections.category ? 'rotate-0' : '-rotate-180'}`}
          />
        </h3>
        {expandedSections.category && (
          <div className="space-y-2">
            <div>Mobile accessory</div>
            <div>Electronics</div>
            <div>Smartphones</div>
            <div>Modern tech</div>
            <button className="text-blue-600 text-sm">See all</button>
          </div>
        )}
      </div>

      {/* Brands */}
      <div className="border-t border-gray-300 py-3 space-y-2">
        <h3
          className="py-2 font-semibold mb-3 flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection('brands')}
        >
          Brands
          <ChevronDown
            className={`w-4 h-4 transition-transform ${expandedSections.brands ? 'rotate-0' : '-rotate-180'}`}
          />
        </h3>
        {expandedSections.brands &&
        <div>
         { brands.map((brand) => (
            <label key={brand} className="flex gap-2">
              <input type="checkbox" className="border-[#BDBDBD] rounded-sm" />
              <span>{brand}</span>
            </label>
          ))}
           <button className="text-blue-600 text-sm">See all</button>
        </div>
          }
       
      </div>

      {/* Features */}
      <div className="border-t border-gray-300 py-3 space-y-2">
        <h3
          className="py-2 font-semibold mb-3 flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection('features')}
        >
          Features
          <ChevronDown
            className={`w-4 h-4 transition-transform ${expandedSections.features ? 'rotate-0' : '-rotate-180'}`}
          />
        </h3>
        {expandedSections.features &&
          features.map((feature) => (
            <label key={feature} className="flex gap-2">
              <input type="checkbox" className="border-[#BDBDBD] rounded-sm" />
              <span>{feature}</span>
            </label>
          ))}
        <button className="text-blue-600 text-sm">See all</button>
      </div>

      {/* Price Filter */}
      <div className="border-t border-gray-300 py-3 space-y-2">
        <h3
          className="py-2 font-semibold mb-3 flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection('priceFilter')}
        >
          Price Range
          <ChevronDown
            className={`w-4 h-4 transition-transform ${expandedSections.priceFilter ? 'rotate-0' : '-rotate-180'}`}
          />
        </h3>

        {expandedSections.priceFilter && (
          <div>
            {/* Slider Track */}
            <div className="relative h-[5px] bg-[#AFD0FF] rounded-[5px] mb-4">
              {/* Fill Bar */}
              <div
                className="absolute h-[5px] bg-[#0D6EFD] rounded-[5px] z-[1]"
                style={{
                  left: `${(min / maxRange) * 100}%`,
                  width: `${((max - min) / maxRange) * 100}%`,
                }}
              />

              {/* Min Slider */}
              <input
                type="range"
                min={0}
                max={maxRange}
                value={min}
                onChange={(e) => setMin(Math.min(Number(e.target.value), max - 1))}
                className="range-thumb z-[2]"
              />

              {/* Max Slider */}
              <input
                type="range"
                min={0}
                max={maxRange}
                value={max}
                onChange={(e) => setMax(Math.max(Number(e.target.value), min + 1))}
                className="range-thumb z-[3]"
              />
            </div>

            {/* Min/Max Inputs */}
            <div className="flex justify-between">
              <div>
                <p>Min</p>
                <input
                  value={min}
                  onChange={(e) => setMin(Number(e.target.value))}
                  type="number"
                  className="p-2 max-w-[110px] border border-gray-300 rounded-md"
                  placeholder="0"
                />
              </div>
              <div>
                <p>Max</p>
                <input
                  value={max}
                  onChange={(e) => setMax(Number(e.target.value))}
                  type="number"
                  className="p-2 max-w-[110px] border border-gray-300 rounded-md"
                  placeholder="9999"
                />
              </div>
            </div>

            <button className="bg-white w-full py-2.5 text-[#0D6EFD] mt-2 rounded-md">
              Apply
            </button>
          </div>
        )}
      </div>
      {/*  conditions */}
      <div className="border-t border-gray-300 py-3 space-y-2">
        <h3
          className="py-2 font-semibold mb-3 flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection('conditions')}
        >
          Condition
          <ChevronDown
            className={`w-4 h-4 transition-transform ${expandedSections.conditions ? 'rotate-0' : '-rotate-180'}`}
          />
        </h3>
        {expandedSections.conditions &&
          conditions.map((condition) => (
            <label key={condition} className="flex gap-2">
              <input type="checkbox" className="border-[#BDBDBD] rounded-sm" />
              <span>{condition}</span>
            </label>
          ))}
        <button className="text-blue-600 text-sm">See all</button>
      </div>
      {/* rating */}
          <div className="border-t border-gray-300 py-3 space-y-2">
        <h3
          className="py-2 font-semibold mb-3 flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection('ratings')}
        >
          Rating
          <ChevronDown
            className={`w-4 h-4 transition-transform ${expandedSections.ratings ? 'rotate-0' : '-rotate-180'}`}
          />
        </h3>
        {expandedSections.ratings&&(
          [5,4,3,2,1].map((rating)=>{
            return(
             <label key={rating} className="flex gap-2">
              <input type="checkbox" className="border-[#BDBDBD] rounded-sm" />
              <StarRating rating={rating} filled/>
            </label>
            )
          })
        )}
        </div>
    </div>
  );
};

export default ListFilter;

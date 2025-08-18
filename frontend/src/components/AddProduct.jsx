import React, { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { Plus, X, Upload, AlertCircle, Package, Tag, Palette, Ruler } from 'lucide-react';
import { AddProductApi } from '../services/ProductApi';
const AddProductForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [selectedImages, setSelectedImages] = useState([]);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
    setValue,
    watch
  } = useForm({
    defaultValues: {
      name: '',
      price: '',
      description: '',
      discount: '',
      brand: '',
      stock: '',
      category: '',
      colors: [{ value: '' }],
      sizes: [{ value: '' }]
    }
  });

  const { fields: colorFields, append: appendColor, remove: removeColor } = useFieldArray({
    control,
    name: 'colors'
  });

  const { fields: sizeFields, append: appendSize, remove: removeSize } = useFieldArray({
    control,
    name: 'sizes'
  });

  const categories = [
    'Electronics',
    'Clothing',
    'Home & Garden',
    'Sports',
    'Books',
    'Toys',
    'Beauty',
    'Automotive'
  ];

  const brands = [
    'Nike',
    'Adidas',
    'Apple',
    'Samsung',
    'Sony',
    'Puma',
    'H&M',
    'Zara',
    'Other'
  ];

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 5) {
      setSubmitMessage('Maximum 5 images allowed');
      return;
    }
    setSelectedImages(files);
  };

  const removeImage = (index) => {
    const newImages = selectedImages.filter((_, i) => i !== index);
    setSelectedImages(newImages);
    
    // Update file input
    const fileInput = document.getElementById('images');
    const dt = new DataTransfer();
    newImages.forEach(file => dt.items.add(file));
    fileInput.files = dt.files;
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const formData = new FormData();
      
      // Add text fields
      formData.append('name', data.name);
      formData.append('price', data.price);
      formData.append('description', data.description);
      formData.append('discount', data.discount || '0');
      formData.append('brand', data.brand);
      formData.append('stock', data.stock || '0');
      formData.append('category', data.category);
      
      // Add colors and sizes arrays
      const colors = data.colors.filter(c => c.value.trim()).map(c => c.value.trim());
      const sizes = data.sizes.filter(s => s.value.trim()).map(s => s.value.trim());
      
      colors.forEach(color => formData.append('color', color));
      sizes.forEach(size => formData.append('size', size));
      
      // Add images
      selectedImages.forEach(image => {
        formData.append('images', image);
      });

    console.log("data submitted: ",formData)
    const result=await AddProductApi(formData);

    } catch (error) {
      console.log("error: ",error)
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-1 bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
      <div className="max-w-5xl mx-auto p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Add New Product</h1>
          </div>
          <p className="text-gray-600">Create a new product listing with all the necessary details</p>
        </div>
        
        {/* Alert Message */}
        {submitMessage && (
          <div className={`p-4 mb-8 rounded-xl flex items-center gap-3 shadow-sm border ${
            submitMessage.includes('successfully') 
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
              : 'bg-red-50 text-red-800 border-red-200'
          }`}>
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span className="font-medium">{submitMessage}</span>
          </div>
        )}

        {/* Main Form Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="space-y-8 p-8">
            
            {/* Basic Information Section */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
                <Tag className="w-5 h-5 text-gray-600" />
                <h2 className="text-xl font-semibold text-gray-900">Basic Information</h2>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Product Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register('name', { required: 'Product name is required' })}
                    className={`w-full px-4 py-3 border-2 rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-100 ${
                      errors.name 
                        ? 'border-red-300 bg-red-50 focus:border-red-400' 
                        : 'border-gray-200 bg-white hover:border-gray-300 focus:border-blue-400'
                    }`}
                    placeholder="Enter product name"
                  />
                  {errors.name && (
                    <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Price <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">$</span>
                    <input
                      type="number"
                      step="0.01"
                      {...register('price', { 
                        required: 'Price is required',
                        min: { value: 0, message: 'Price must be positive' }
                      })}
                      className={`w-full pl-8 pr-4 py-3 border-2 rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-100 ${
                        errors.price 
                          ? 'border-red-300 bg-red-50 focus:border-red-400' 
                          : 'border-gray-200 bg-white hover:border-gray-300 focus:border-blue-400'
                      }`}
                      placeholder="0.00"
                    />
                  </div>
                  {errors.price && (
                    <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.price.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Brand <span className="text-red-500">*</span>
                  </label>
                  <select
                    {...register('brand', { required: 'Brand is required' })}
                    className={`w-full px-4 py-3 border-2 rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-100 bg-white ${
                      errors.brand 
                        ? 'border-red-300 bg-red-50 focus:border-red-400' 
                        : 'border-gray-200 hover:border-gray-300 focus:border-blue-400'
                    }`}
                  >
                    <option value="" className="text-gray-400">Select Brand</option>
                    {brands.map(brand => (
                      <option key={brand} value={brand}>{brand}</option>
                    ))}
                  </select>
                  {errors.brand && (
                    <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.brand.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    {...register('category', { required: 'Category is required' })}
                    className={`w-full px-4 py-3 border-2 rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-100 bg-white ${
                      errors.category 
                        ? 'border-red-300 bg-red-50 focus:border-red-400' 
                        : 'border-gray-200 hover:border-gray-300 focus:border-blue-400'
                    }`}
                  >
                    <option value="" className="text-gray-400">Select Category</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                  {errors.category && (
                    <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.category.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">Stock</label>
                  <input
                    type="number"
                    {...register('stock', { 
                      min: { value: 0, message: 'Stock must be positive' }
                    })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-100 hover:border-gray-300 focus:border-blue-400"
                    placeholder="0"
                  />
                  {errors.stock && (
                    <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.stock.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">Discount (%)</label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('discount', { 
                      min: { value: 0, message: 'Discount must be positive' },
                      max: { value: 100, message: 'Discount cannot exceed 100%' }
                    })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-100 hover:border-gray-300 focus:border-blue-400"
                    placeholder="0"
                  />
                  {errors.discount && (
                    <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.discount.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Description Section */}
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  {...register('description', { required: 'Description is required' })}
                  rows="5"
                  className={`w-full px-4 py-3 border-2 rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-100 resize-none ${
                    errors.description 
                      ? 'border-red-300 bg-red-50 focus:border-red-400' 
                      : 'border-gray-200 bg-white hover:border-gray-300 focus:border-blue-400'
                  }`}
                  placeholder="Enter detailed product description..."
                />
                {errors.description && (
                  <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.description.message}
                  </p>
                )}
              </div>
            </div>

            {/* Product Variants Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Colors */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2">
                  <Palette className="w-5 h-5 text-gray-600" />
                  <h3 className="text-lg font-semibold text-gray-900">
                    Colors <span className="text-red-500">*</span>
                  </h3>
                </div>
                <div className="space-y-3">
                  {colorFields.map((field, index) => (
                    <div key={field.id} className="flex gap-3">
                      <input
                        {...register(`colors.${index}.value`, { required: 'Color is required' })}
                        className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-100 hover:border-gray-300 focus:border-blue-400"
                        placeholder="Enter color (e.g., Red, Blue, Black)"
                      />
                      {colorFields.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeColor(index)}
                          className="px-3 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors duration-200 border-2 border-red-200 hover:border-red-300"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => appendColor({ value: '' })}
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium p-2 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                  >
                    <Plus className="w-5 h-5" />
                    Add Color
                  </button>
                </div>
              </div>

              {/* Sizes */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2">
                  <Ruler className="w-5 h-5 text-gray-600" />
                  <h3 className="text-lg font-semibold text-gray-900">
                    Sizes <span className="text-red-500">*</span>
                  </h3>
                </div>
                <div className="space-y-3">
                  {sizeFields.map((field, index) => (
                    <div key={field.id} className="flex gap-3">
                      <input
                        {...register(`sizes.${index}.value`, { required: 'Size is required' })}
                        className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-100 hover:border-gray-300 focus:border-blue-400"
                        placeholder="Enter size (e.g., S, M, L, XL, 32, 34)"
                      />
                      {sizeFields.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeSize(index)}
                          className="px-3 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors duration-200 border-2 border-red-200 hover:border-red-300"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => appendSize({ value: '' })}
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium p-2 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                  >
                    <Plus className="w-5 h-5" />
                    Add Size
                  </button>
                </div>
              </div>
            </div>

            {/* Images Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2">
                <Upload className="w-5 h-5 text-gray-600" />
                <h3 className="text-lg font-semibold text-gray-900">Product Images</h3>
                <span className="text-sm text-gray-500">(Maximum 5 images)</span>
              </div>
              
              <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 transition-colors duration-200 hover:border-gray-400 hover:bg-gray-50">
                <input
                  id="images"
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
                <label
                  htmlFor="images"
                  className="flex flex-col items-center justify-center cursor-pointer"
                >
                  <div className="p-4 bg-blue-100 rounded-full mb-4">
                    <Upload className="w-8 h-8 text-blue-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-700 mb-1">Upload Product Images</h4>
                  <p className="text-sm text-gray-500 mb-2">Drag and drop or click to browse</p>
                  <p className="text-xs text-gray-400">PNG, JPG, JPEG up to 5 files</p>
                </label>
                
                {selectedImages.length > 0 && (
                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <h4 className="text-sm font-semibold text-gray-700 mb-4">Selected Images ({selectedImages.length}/5)</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedImages.map((file, index) => (
                        <div key={index} className="flex items-center justify-between bg-gray-50 p-4 rounded-xl border">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Upload className="w-4 h-4 text-blue-600" />
                            </div>
                            <span className="text-sm font-medium text-gray-700 truncate max-w-[200px]">{file.name}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors duration-200"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6 border-t border-gray-100">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleSubmit(onSubmit)}
                  disabled={isSubmitting}
                  className={`px-8 py-4 rounded-xl font-semibold text-white transition-all duration-200 transform focus:outline-none focus:ring-4 focus:ring-blue-200 ${
                    isSubmitting
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0'
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Creating Product...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Package className="w-5 h-5" />
                      Create Product
                    </div>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProductForm;
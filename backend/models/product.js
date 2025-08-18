// models/Product.js
import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: String,
  price: {
    type: Number,
    required: true
  },
  discount: {
    type: Number,
    default: 0 // flat discount or percent
  },
  images: [String],
  category: {
    type: String,
    required: true
  },
  brand: String,
  stock: {
    type: Number,
    required: true,
    default: 0
  },
  rating: {
    type: Number,
    default: 0
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  tags: [String]
  ,
  reviews: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Review'
  }],

  color: [String],
  size: [String]
}, { timestamps: true });

export const productDB = mongoose.model('Product', productSchema);

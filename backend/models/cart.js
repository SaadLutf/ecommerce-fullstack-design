// models/Cart.js
import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
    name:String,
    product: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Product', 
        required: true 
    },
    quantity: { type: Number, default: 1 },

    size: { type: String },   // e.g. "M", "L", "XL"
    color: { type: String },  // e.g. "Red", "Blue"
    variantId: { type: String }, // optional: specific SKU/variant ID

    price: Number,
    image:String
}, { _id: false });

const cartSchema = new mongoose.Schema({
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    items: [cartItemSchema]
}, { timestamps: true });

export const cartDB = mongoose.model('Cart', cartSchema);

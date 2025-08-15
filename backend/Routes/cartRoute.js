import express from "express";
import mongoose from "mongoose";
import { cartDB } from "../models/cart.js";
import { verifyToken } from "../middlewares/authMiddleware.js";
import { productDB } from "../models/Product.js";
const router = express.Router();


// Get user's cart
router.get("/", verifyToken, async (req, res) => {
    try {
        const cart = await cartDB.findOne({ userId: req.user.userId })
            .populate("items.product");
        res.json(cart || { items: [] });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add product to cart
router.post("/", verifyToken, async (req, res) => {
    try {
        const { productId, quantity = 1, size = null, color = null } = req.body;

        if (!productId) {
            return res.status(400).json({ message: "Product ID required" });
        }

        // Fetch product details
        const product = await productDB.findById(productId);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        if (product.price == null) {
            return res.status(400).json({ message: "Product price is missing" });
        }

        const price = product.price;
        const image = product.images?.[0] || "";
        const name = product.name; // ✅ store product name

        // Find the user's cart
        let cart = await cartDB.findOne({ userId: req.user.userId });

        if (!cart) {
            // No cart exists → create new with this item
            cart = new cartDB({
                userId: req.user.userId,
                items: [{
                    product: productId,
                    name,      // ✅ store name here
                    quantity,
                    size,
                    color,
                    price,
                    image
                }]
            });
        } else {
            // Try to find existing item with same product, size & color
            const existingItem = cart.items.find(
                item =>
                    item.product.toString() === productId &&
                    item.size === size &&
                    item.color === color
            );

            if (existingItem) {
                // If found → update quantity
                existingItem.quantity += quantity;
            } else {
                // If not found → push new item
                cart.items.push({
                    product: productId,
                    name,      // ✅ store name here
                    quantity,
                    size,
                    color,
                    price,
                    image
                });
            }
        }

        await cart.save();
        return res.status(200).json(cart);
    } catch (error) {
        console.error("Error: ", error);
        return res.status(500).json({ message: "Server error", error: error.message });
    }
});




// Update quantity
router.put("/", verifyToken, async (req, res) => {
    try {
        const { productId, quantity } = req.body;
        const cart = await cartDB.findOne({ userId: req.user.userId });

        if (!cart) return res.status(404).json({ message: "Cart not found" });

        const item = cart.items.find(item => item.product.toString() === productId);
        if (item) {
            item.quantity = quantity;
            await cart.save();
        }

        res.json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// remove all items
router.delete('/all-items', verifyToken, async (req, res) => {
     console.log('Remove all items route called');
  console.log("Full decoded user object:", req.user);
  try {
    console.log("DELETE /cart/all called");
    console.log("Full decoded user object:", req.user);

    const userId = req.user.userId;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "Invalid token: No user ID found"
      });
    }

    // Convert userId string to ObjectId for querying MongoDB
    let userObjectId;
    try {
      userObjectId = new mongoose.Types.ObjectId(userId);
    } catch (err) {
      console.error("Invalid user ID format:", err);
      return res.status(400).json({
        success: false,
        message: "Invalid user ID format"
      });
    }

    console.log("Attempting to clear cart for userId:", userObjectId);

    const updatedCart = await cartDB.findOneAndUpdate(
      { userId: userObjectId },
      { $set: { items: [] } },
      { new: true, runValidators: true }
    );

    console.log("Updated cart result:", updatedCart);

    if (!updatedCart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found for this user"
      });
    }

    res.status(200).json({
      success: true,
      message: "Cart cleared successfully",
      data: {
        cartId: updatedCart._id,
        userId: updatedCart.userId,
        items: updatedCart.items,
        itemCount: updatedCart.items.length
      }
    });

  } catch (error) {
    console.error("Error clearing cart:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Remove product
router.delete("/:id", verifyToken, async (req, res) => {
    try {
        const { productId } = req.params;
        const cart = await cartDB.findOneAndUpdate(
            { userId: req.user.userId },
            { $pull: { items: { product: productId } } },
            { new: true }
        );
        res.json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});



export default router;

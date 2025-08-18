import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from 'url';
import { productDB } from "../models/Product.js";
import { verifyToken } from "../middlewares/authMiddleware.js";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const router = express.Router();

//  Setup Multer Disk Storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });

//get all products

router.get('/all', async (req, res) => {
  try {
    const products = await productDB.find();
    return res.status(200).json(products)
  } catch (error) {

  }
})


// get featured products

router.get('/featured', async (req, res) => {
  try {
    const featuredProducts = await productDB.find({ isFeatured: true })
    if (!featuredProducts) {
      return res.status(404).json({ message: "No featured products found" })
    }
    return res.status(200).json({ featuredProducts })
  } catch (error) {
    console.error("Error: ", error);
    return res.status(500).json({ message: "Internal server error" });
  }
})



// get products by name / category
router.get('/', async (req, res) => {
  const { name, category } = req.query;
  if (!name && !category) {
    return res.status(400).json({ message: "missing fields" })
  }

  const filter = {} //to get similar matches

  if (name) {
    filter.name = { $regex: name, $options: "i" };
  }
  if (category) {
    filter.category = category;
  }
  try {
    const products = await productDB.find(filter);
    if (products.length === 0) {
      return res.status(404).json({ message: "no matches found" })
    }
    return res.status(200).json(products);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }


})

// get product by id
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ message: "Missing fields" });
  }
  try {
    const product = await productDB.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    return res.status(200).json(product);
  } catch (error) {
    console.error("Error: ", error);
    return res.status(500).json({ message: "Internal server error" });
  }
})

//  Add Product

router.post("/", upload.array("images", 5), async (req, res) => {
  const {
    name,
    price,
    description,
    discount,
    brand,
    stock,
    color,
    size,
    category,

  } = req.body;


  if (!name || !price || !description || !size || !brand || !color || !category) {
    return res.status(400).json({ message: "Missing required fields" });
  }


  const imageUrls = req.files.map(file => `/uploads/${file.filename}`);


  const newProduct = {

    name: name.trim(),
    price: Number(price),
    description,
    discount: Number(discount) || 0,
    brand,
    stock: Number(stock) || 0,
    color: Array.isArray(color) ? color : [color],
    size: Array.isArray(size) ? size : [size],
    category,
    images: imageUrls
  };


  try {
    const product = await productDB.create(newProduct);
    return res.status(201).json({ message: "New product created successfully", product });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// edit product

router.patch('/:id', async (req, res) => {
  const { id } = req.params;
  const updates = { ...req.body };
  try {
    const updatedProduct = await productDB.findByIdAndUpdate(id, updates,
      {
        new: true,
        runValidators: true
      }
    );
    if (!updatedProduct) {
      return res.status(404).json({ message: "product not found" });
    }
    return res.status(200).json({ message: "product updated successfully", updatedProduct })
  } catch (error) {
    console.error("error: ", error);
    return res.status(500).json({ message: "Internal server error" });
  }
})

// featured status

router.patch('/toggleFeatured/:id', async (req, res) => {
  const { id } = req.params;
  const { currentStatus } = req.body;

  try {
    const updatedProduct = await productDB.findByIdAndUpdate(
      id,
      { isFeatured: currentStatus },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json(updatedProduct);
  } catch (error) {
    console.error('Error toggling featured status:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

//delete product
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const deletedProduct = await productDB.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

//add images to product

router.patch('/:id/add-images', upload.array('images', 5), async (req, res) => {
  const { id } = req.params;
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ message: "At least one image is required" })
  }
  const imagePaths = req.files.map(file => `/uploads/${file.filename}`)
  try {
    const updatedProduct = await productDB.findByIdAndUpdate(id, { $push: { images: { $each: imagePaths } } },
      { new: true, runValidators: true }
    )
    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    return res.status(200).json({ message: "images added successfully", updatedProduct })

  } catch (error) {
    console.error("Error: ", error);
    return res.status(500).json({ message: "Internal server error" });
  }
})

//delete images from a product by id 

router.delete('/:id/delete-images', async (req, res) => {
  const { id } = req.params;
  const { imagePaths } = req.body;
  if (!Array.isArray(imagePaths) || imagePaths.length === 0) {
    return res.status(400).json({ message: "Invalid input" })
  }
  try {

    imagePaths.forEach((imagePath) => {
      const fullPath = path.join(__dirname, '..', imagePath);
      if (fs.existsSync(fullPath)) {
        fs.unlinkSync(fullPath)
      }
    })
    const updatedProduct = await productDB.findByIdAndUpdate(id,
      { $pull: { images: { $in: imagePaths } } },
      { new: true }
    )
    if (!updatedProduct) {
      return res.status(404).json({ message: "Not found" })
    }
    return res.status(200).json({ message: "images deleted successfully" });

  } catch (error) {
    console.error("Error: ", error);
    return res.status(500).json({ message: "Internal server error" });
  }

})

export default router;

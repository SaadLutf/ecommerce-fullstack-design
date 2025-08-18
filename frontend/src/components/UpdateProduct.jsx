import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ProductById, addImageApi, deleteImagesApi, updateProductApi } from "../services/ProductApi";

const EditProductForm = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [formData, setFormData] = useState({});
    const [selectedImages, setSelectedImages] = useState([]);
    const [imagesToDelete, setImagesToDelete] = useState([]);
    const [newImages, setNewImages] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch product
    useEffect(() => {
        async function fetchProduct() {
            try {
                const res = await ProductById(id);
                setProduct(res.data);
                setFormData({
                    name: res.data.name,
                    price: res.data.price,
                    description: res.data.description,
                    discount: res.data.discount || 0,
                    brand: res.data.brand || "",
                    stock: res.data.stock || 0,
                    tags: res.data.tags?.join(", ") || "",
                    color: res.data.color?.join(", ") || "",
                    size: res.data.size?.join(", ") || ""
                });
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        fetchProduct();
    }, [id]);

    // Handle text input change
    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    // Handle new images select
    const handleImageChange = (e) => {
        setNewImages([...e.target.files]);
    };

    // Toggle image selection for deletion
    const toggleImageSelection = (img) => {
        setImagesToDelete((prev) =>
            prev.includes(img) ? prev.filter((i) => i !== img) : [...prev, img]
        );
    };

    // Submit product details update
    const handleUpdateProduct = async (e) => {
        e.preventDefault();

        // Convert string inputs into arrays for tags, color, size
        const payload = {
            ...formData,
            tags: formData.tags ? formData.tags.split(",").map((t) => t.trim()) : [],
            color: formData.color ? formData.color.split(",").map((c) => c.trim()) : [],
            size: formData.size ? formData.size.split(",").map((s) => s.trim()) : []
        };

        try {
            await updateProductApi(id, payload);
            alert("Product updated!");
        } catch (err) {
            console.error(err);
        }
    };

    // Upload new images
    const handleAddImages = async () => {
        if (!newImages.length) return alert("No images selected");
        const fd = new FormData();
        newImages.forEach((img) => fd.append("images", img));
        try {
            await addImageApi(id, fd);
            alert("Images added!");
            window.location.reload();
        } catch (err) {
            console.error(err);
        }
    };

    // Delete selected images
    const handleDeleteImages = async () => {
        if (!imagesToDelete.length) return alert("No images selected for deletion");
        try {
            await deleteImagesApi(id, imagesToDelete);
            alert("Images deleted!");
            window.location.reload();
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <p className="text-center">Loading...</p>;

    return (
        <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow">
            <h2 className="text-2xl font-bold mb-4">Edit Product</h2>

            {/* Update Form */}
            <form onSubmit={handleUpdateProduct} className="space-y-4">
                {/* Name */}
                <div>
                    <label className="block text-sm font-semibold">Name</label>
                    <input
                        type="text"
                        name="name"
                        className="w-full border rounded px-3 py-2"
                        value={formData.name || ""}
                        onChange={handleChange}
                    />
                </div>

                {/* Price */}
                <div>
                    <label className="block text-sm font-semibold">Price</label>
                    <input
                        type="number"
                        name="price"
                        className="w-full border rounded px-3 py-2"
                        value={formData.price || ""}
                        onChange={handleChange}
                    />
                </div>

                {/* Discount */}
                <div>
                    <label className="block text-sm font-semibold">Discount</label>
                    <input
                        type="number"
                        name="discount"
                        className="w-full border rounded px-3 py-2"
                        value={formData.discount || ""}
                        onChange={handleChange}
                    />
                </div>

                {/* Brand */}
                <div>
                    <label className="block text-sm font-semibold">Brand</label>
                    <input
                        type="text"
                        name="brand"
                        className="w-full border rounded px-3 py-2"
                        value={formData.brand || ""}
                        onChange={handleChange}
                    />
                </div>

                {/* Stock */}
                <div>
                    <label className="block text-sm font-semibold">Stock</label>
                    <input
                        type="number"
                        name="stock"
                        className="w-full border rounded px-3 py-2"
                        value={formData.stock || ""}
                        onChange={handleChange}
                    />
                </div>

                {/* Tags */}
                <div>
                    <label className="block text-sm font-semibold">Tags (comma separated)</label>
                    <input
                        type="text"
                        name="tags"
                        className="w-full border rounded px-3 py-2"
                        value={formData.tags || ""}
                        onChange={handleChange}
                    />
                </div>

                {/* Colors */}
                <div>
                    <label className="block text-sm font-semibold">Colors (comma separated)</label>
                    <input
                        type="text"
                        name="color"
                        className="w-full border rounded px-3 py-2"
                        value={formData.color || ""}
                        onChange={handleChange}
                    />
                </div>

                {/* Sizes */}
                <div>
                    <label className="block text-sm font-semibold">Sizes (comma separated)</label>
                    <input
                        type="text"
                        name="size"
                        className="w-full border rounded px-3 py-2"
                        value={formData.size || ""}
                        onChange={handleChange}
                    />
                </div>

                {/* Description */}
                <div>
                    <label className="block text-sm font-semibold">Description</label>
                    <textarea
                        name="description"
                        className="w-full border rounded px-3 py-2"
                        value={formData.description || ""}
                        onChange={handleChange}
                    />
                </div>

                <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                    Update Product
                </button>
            </form>

            {/* Existing Images */}
            <div className="mt-8">
                <h3 className="text-lg font-semibold mb-2">Existing Images</h3>
                <div className="grid grid-cols-3 gap-4">
                    {product.images?.map((img) => (
                        <div
                            key={img}
                            className={`relative border rounded overflow-hidden cursor-pointer ${imagesToDelete.includes(img) ? "ring-4 ring-red-500" : ""
                                }`}
                            onClick={() => toggleImageSelection(img)}
                        >
                            <img src={`http://localhost:3000${img}`} alt="" className="w-full h-32 object-cover" />
                        </div>
                    ))}
                </div>
                <div className="flex gap-2 mt-4">
                    <button
                        onClick={handleDeleteImages}
                        className="bg-red-500 text-white px-4 py-2 rounded"
                    >
                        Delete Selected
                    </button>
                </div>
            </div>

            {/* Add New Images */}
            <div className="mt-8">
                <h3 className="text-lg font-semibold mb-2">Add New Images</h3>
                <input
                    type="file"
                    multiple
                    onChange={handleImageChange}
                    className="mb-4"
                />
                <button
                    onClick={handleAddImages}
                    className="bg-green-500 text-white px-4 py-2 rounded"
                >
                    Upload Images
                </button>
            </div>
        </div>
    );
};

export default EditProductForm;

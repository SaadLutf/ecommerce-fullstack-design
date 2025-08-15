import React, { useEffect, useState } from 'react';
import { getAllProducts,toggleFeaturedApi } from '../services/ProductApi';
import { useNavigate } from 'react-router-dom';
import { deleteProductApi } from '../services/ProductApi';
const ShowAllProducts = () => {
  const [products, setProducts] = useState([]);
  const navigate=useNavigate();
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await getAllProducts();
        setProducts(res.data);
        console.log(res.data);
      } catch (error) {
        console.log('error: ', error);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    console.log(products);
  }, [products]);

  const handleDelete = async (id) => {
    const confirm = window.confirm('Are you sure you want to delete this product?');
    if (!confirm) return;

    try {
     await deleteProductApi(id);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

//   const toggleFeatured = async (id, currentStatus) => {
//     try {
//       await fetch(`/api/products/${id}/feature`, {
//         method: 'PATCH',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ isFeatured: !currentStatus }),
//       });

//       setProducts((prev) =>
//         prev.map((p) => (p._id === id ? { ...p, isFeatured: !currentStatus } : p))
//       );
//     } catch (error) {
//       console.error('Error updating featured status:', error);
//     }
//   };

const toggleFeatured = async (id, currentStatus) => {
  try {
    const res = await toggleFeaturedApi(id, { currentStatus: !currentStatus });

    // Update local state to reflect change
    setProducts((prev) =>
      prev.map((p) =>
        p._id === id ? { ...p, isFeatured: !currentStatus } : p
      )
    );
  } catch (error) {
    console.error("Error toggling featured status:", error);
  }
};
// navigate to edit page
  const handleEdit = (id) => {
    navigate(`/product/edit/${id}`)
  };

  return (
    <div className="container mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">All Products</h1>

      {products.length === 0 ? (
        <p className="text-gray-500 text-lg text-center py-10">
          No products found.
        </p>
      ) : (
        <div className="bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto">
              <thead className="bg-gray-100 text-gray-600">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold border-b">
                    Image
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold border-b">
                    Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold border-b">
                    Price
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold border-b">
                    Featured
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold border-b">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr
                    key={product._id}
                    className="hover:bg-gray-50 transition-colors duration-200 border-b"
                  >
                    <td className="px-6 py-4">
                      {product.images && product.images.length > 0 ? (
                        <img
                          src={`http://localhost:3000${product.images[0]}`}
                          alt={product.name}
                          className="h-16 w-16 object-cover rounded-lg border border-gray-200"
                          
                        />
                      ) : (
                        <img
                          src="https://via.placeholder.com/64"
                          alt="Placeholder"
                          className="h-16 w-16 object-cover rounded-lg border border-gray-200"
                        />
                      )}
                    </td>
                    <td className="px-6 py-4 text-gray-800">{product.name}</td>
                    <td className="px-6 py-4 text-gray-800">
                      ${product.price.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <input
                        type="checkbox"
                        checked={product.isFeatured}
                        onChange={() => toggleFeatured(product._id, product.isFeatured)}
                        className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-6 py-4 text-center space-x-3">
                      <button
                        onClick={() => handleEdit(product._id)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors duration-200"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors duration-200"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShowAllProducts;
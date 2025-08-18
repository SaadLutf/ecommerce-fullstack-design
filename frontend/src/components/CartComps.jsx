import React, { useEffect, useState } from 'react';
import {
  getLocalCart,
  removeFromLocalCart,
  clearLocalCart
} from '../utils/localcart';
import { getCartItemsApi, removeAllItemsApi, removeItemApi } from '../services/CartApis';

const CartComps = ({ reload }) => {
  const token = localStorage.getItem('authToken') || null;
  const [cartItems, setCartItems] = useState([]);

  // fetch items (API)
  const fetchCartItems = async () => {
    try {
      const res = await getCartItemsApi(token);
      setCartItems(res.data.items);
    } catch (error) {
      console.error("Failed to fetch cart items:", error);
    }
  };

  // load cart (local or API)
  useEffect(() => {
    if (!token) {
      setCartItems(getLocalCart());
    } else {
      fetchCartItems();
    }
  }, [token]);

  // reload when SaveForLater triggers
  useEffect(() => {
    if (!token) {
      setCartItems(getLocalCart());
    } else {
      fetchCartItems();
    }
  }, [reload]);

  // debug log
  useEffect(() => {
    console.log("Cart items updated: ", cartItems);
  }, [cartItems]);

  // remove item
  const handleRemove = (productId) => {
    if (!token) {
      removeFromLocalCart(productId);
      setCartItems(getLocalCart());
      return;
    }

    const removeItem = async () => {
      try {
        await removeItemApi(productId, token);
        fetchCartItems();
      } catch (error) {
        console.error(error);
      }
    };
    removeItem();
  };

  // clear cart
  const handleClear = async () => {
    if (!token) {
      clearLocalCart();
      setCartItems([]);
      return;
    }
    try {
      await removeAllItemsApi(token);
      setCartItems([]);
    } catch (error) {
      console.error("Failed to clear cart:", error);
    }
  };

  // totals
  const subtotal = cartItems.reduce(
    (acc, item) => acc + (item.product?.price || 0) * item.quantity,
    0
  );
  const discount = subtotal > 500 ? 50 : 0;
  const taxRate = 0.1;
  const tax = (subtotal - discount) * taxRate;
  const total = subtotal - discount + tax;

  return (
    <div>
      <div className="max-w-[1180px] mx-auto md:flex justify-between space-y-4">
        {/* Left - Cart Items */}
        <div className="max-w-[880px] w-full bg-white p-5 rounded-md space-y-5 max-h-[552px]">
          <div className="overflow-y-scroll max-h-[400px] space-y-5">
            {cartItems.length === 0 ? (
              <div className="text-center text-gray-500 py-10">
                🛒 Your cart is empty
              </div>
            ) : (
              cartItems.map((item, index) => (
                <div
                  key={item.product?._id || index}
                  className="w-full flex-col md:flex justify-between"
                >
                  <div className="flex gap-2.5">
                    <div className="p-3 bg-[#F7F7F7] rounded-md h-fit">
                      <img
                        src={`http://localhost:3000${item.product?.image || item.product?.images?.[0]}`}
                        alt={item.product?.name}
                        width={52}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <h6 className="font-medium">{item.product?.name}</h6>
                      <div className="text-gray-500">
                        <p>
                          Size: {item.product?.size || "-"}, Color: {item.product?.color || "-"}, Material:{" "}
                          {item.product?.material || "-"}
                        </p>
                        <p>Seller: {item.product?.seller || "Unknown"}</p>
                      </div>
                      <div className="md:flex gap-2 hidden">
                        <button
                          onClick={() => handleRemove(item.product._id)}
                          className="py-1.5 px-2.5 text-sm text-[#FA3434] font-medium border-gray-300 border rounded-md"
                        >
                          Remove
                        </button>

                        <button className="py-1.5 px-2.5 text-sm text-[#0D6EFD] font-medium border-gray-300 border rounded-md">
                          Save for later
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3 md:block flex items-center justify-between">
                    <p className="font-medium text-right">
                      ${item.product?.price ? item.product.price.toFixed(2) : "0.00"}
                    </p>
                    <label className="p-1 border border-b-gray-300 rounded-md outline-0">
                      Qty: {item.quantity}
                    </label>
                  </div>
                </div>
              ))
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="flex justify-between">
              <button className="flex items-center gap-2 bg-gradient-to-b from-[#127FFF] to-[#0067FF] py-1.5 px-2.5 text-white font-medium border-gray-300 border rounded-md">
                Back to shop
              </button>
              <button
                onClick={handleClear}
                className="py-1.5 px-2.5 text-[#FA3434] font-medium border-gray-300 border rounded-md"
              >
                Remove all
              </button>
            </div>
          )}
        </div>

        {/* Right - Checkout */}
        <div className="md:max-w-[280px] w-full md:space-y-3">
          {/* Coupon */}
          <div className="w-full bg-white border border-gray-300 rounded-md py-5 px-4">
            <h6>Have a coupon?</h6>
            <div className="border-gray-300 border rounded-md flex w-full ">
              <input
                type="text"
                className="p-2.5 max-w-[164px]"
                placeholder="Add coupon"
              />
              <button className="p-2.5 border-l border-gray-300 font-medium text-[#0D6EFD]">
                Apply
              </button>
            </div>
          </div>

          {/* Checkout */}
          <div className="w-full bg-white border border-gray-300 rounded-md py-5 px-4">
            <div className="space-y-1">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Discount:</span>
                <span className="text-[#00B517]">
                  - ${discount.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between mb-6">
                <span>Tax (10%):</span>
                <span className="text-[#FA3434]">+ ${tax.toFixed(2)}</span>
              </div>
            </div>

            {/* Total */}
            <div className="flex justify-between py-6 border-t border-gray-300">
              <span className="font-semibold">Total:</span>
              <span className="text-xl font-semibold">
                ${total.toFixed(2)}
              </span>
            </div>

            <button className="w-full text-lg font-medium bg-[#00B517] py-4 rounded-md text-white mb-4">
              Checkout
            </button>

            {/* Trust badges */}
            <div>
              <img src="/uploads/TrutBadges.jpg" alt="Trust Badges" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartComps;

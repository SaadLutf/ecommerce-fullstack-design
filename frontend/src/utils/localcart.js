// utils/localCart.js

const CART_KEY = "guest_cart";

export const getLocalCart = () => {
  const data = localStorage.getItem(CART_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveLocalCart = (cart) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};


export const addToLocalCart = (product) => {
  const cart = getLocalCart();

  // find by product._id
  const exists = cart.find(item => item.product._id === product._id);

  if (exists) {
    exists.quantity += 1;
  } else {
    cart.push({
      product: { ...product }, 
      quantity: 1,
    });
  }

  saveLocalCart(cart);
};

export const removeFromLocalCart = (productId) => {
  const cart = getLocalCart().filter(item => item.product._id !== productId);
  saveLocalCart(cart);
};

export const clearLocalCart = () => {
  localStorage.removeItem(CART_KEY);
};

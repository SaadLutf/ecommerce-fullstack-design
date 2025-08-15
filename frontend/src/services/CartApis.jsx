import API from "./Apis";
//  add to cart
export const addToCartApi = (token, productId) => {
    return API.post(
        "/cart",
        { productId },
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
};
// get cart items
export const getCartItemsApi = (token) => {
    return API.get('/cart',
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
}


// remove all items from cart
export const removeAllItemsApi = (token) => {
    return API.delete('/cart/all-items', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
}

// remove item from cart by id

export const removeItemApi = (id, token) => {
    return API.delete(`/cart/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
}
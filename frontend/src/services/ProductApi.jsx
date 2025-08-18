import API from "./Apis";
// get products
export const getFeaturedProducts = () => {
    return API.get('/product/featured')
}

//get products by category
export const productsByCategoryApi = (category) => {
    return API.get('/product', {
        params: {
            category: category
        }
    });
};
// get product details by id 
export const ProductById = (id) => {
    return API.get(`/product/${id}`);
}

// get all products
export const getAllProducts = () => {
    return API.get('/product/all')
}

// add product
export const AddProductApi = (data) => {
    return API.post('/product', data)
}


// toggle feature
export const toggleFeaturedApi = (id, data) => {
    return API.patch(`/product/toggleFeatured/${id}`, data);
};

// edit/update product

export const updateProductApi = (id, data) => {
    return API.patch(`/product/${id}`, data)
}

// add image during update

export const addImageApi = (id, data) => {
    return API.patch(`product/${id}/add-images`, data, {
        headers: { "Content-Type": "multipart/form-data" }
    });
};
// add delete during update

export const deleteImagesApi = (id, imagePaths) => {
    return API.delete(`product/${id}/delete-images`, {
        data: { imagePaths }
    });
};

// delete product

export const deleteProductApi=(id)=>{
    return API.delete(`/product/${id}`);
    
}
// get products by name
export const productsByNameApi = (name) => {
    return API.get('/product', {
        params: {
            name: name
        }
    });
};
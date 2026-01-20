import React, { createContext, useContext } from 'react';


export const ProductContext = createContext({
    selectedProductId: null,
    setSelectedProductId: () => {},
    setCurrentPage: () => {},
    products: []
});

export const useProductContext = () => {
    return useContext(ProductContext);
};








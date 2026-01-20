

import React, { useReducer, useCallback, useMemo } from 'react';
import { ProductStateContext, ProductDispatchContext } from './ProductData';

const productReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_PRODUCT':
            if (!action.payload.name || action.payload.price <= 0 || action.payload.stock < 0 || !action.payload.supplier) {
                return state;
            }
            const newProduct = { ...action.payload, image: action.payload.image || 'https://via.placeholder.com/100x100?text=Product' };
            return [...state, newProduct];
        case 'DELETE_PRODUCT':
            return state.filter(product => product.id !== action.payload.id);
        case 'EDIT_PRODUCT':
            return state.map(product =>
                product.id === action.payload.id
                    ? {
                        ...product,
                        name: action.payload.name,
                        price: action.payload.price,
                        stock: action.payload.stock,
                        supplier: action.payload.supplier,
                        image: action.payload.image || product.image
                    }
                    : product
            );
        default:
            return state;
    }
};

const initialData = [ 	{
    "name": "Watch",
    "price": 3000,
    "stock": 25,
    "supplier": "Sonota",
    "image": "https://th.bing.com/th/id/OIP.-D7SWDcg626rFWQGAsnAyQHaE8?w=312&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
    "id": 1764048257876
    }, 	{
    "name": "Apple 16Pro ",
    "price": 70000,
    "stock": 30,
    "supplier": "Apple Company",
    "image": "https://th.bing.com/th?q=Apple+16+Phone&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.5&pid=InlineBlock&rm=3&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247f",
    "id": 1764048257877
    },
    {
    "name": "Earbuds ",
    "price": 2000,
    "stock": 30,
    "supplier": "Boat",
    "image": "https://tse4.mm.bing.net/th/id/OIP.bacrnTIonF_-jhOssxveZwHaI8?pid=ImgDet&w=178&h=215&c=7&dpr=1.5&o=7&rm=3",
    "id": 1764048257878
    },
       {
    "name": "Chair ",
    "price": 2000,
    "stock": 30,
    "supplier": "Sonic",
    "image": "data:image/jpeg;base64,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",
    "id": 1764048257879
    }
];

export const ProductProvider = ({ children }) => {
    const [products, dispatch] = useReducer(productReducer, initialData);

    const addProduct = useCallback((product) => {
        dispatch({ type: 'ADD_PRODUCT', payload: product });
    }, []);

    const deleteProduct = useCallback((id) => {
        dispatch({ type: 'DELETE_PRODUCT', payload: { id } });
    }, []);

    const editProduct = useCallback((id, newName, newPrice, newStock, newSupplier) => {
        dispatch({
            type: 'EDIT_PRODUCT',
            payload: {
                id,
                name: newName,
                price: newPrice,
                stock: newStock,
                supplier: newSupplier
            }
        });
    }, []);

    const productDispatchValue = useMemo(() => ({
        addProduct,
        deleteProduct,
        editProduct
    }), [addProduct, deleteProduct, editProduct]);


    return (
        <ProductStateContext.Provider value={products}>
            <ProductDispatchContext.Provider value={productDispatchValue}>
                {children}
            </ProductDispatchContext.Provider>
        </ProductStateContext.Provider>
    );
};
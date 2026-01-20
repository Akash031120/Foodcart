
import { createContext, useContext } from 'react';

export const ProductStateContext = createContext(null);

export const ProductDispatchContext = createContext(null);


export function useProductState() {
    const context = useContext(ProductStateContext);
    if (context === null) {
        throw new Error('useProductState must be used the   within a ProductProvider');
    }
    return context;
}

export function useProductDispatch() {
    const context = useContext(ProductDispatchContext);
    if (context === null) {
        throw new Error('useProductDispatch must be used within a ProductProvider');
    }
    return context;
}
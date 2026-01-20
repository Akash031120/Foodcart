import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    cart: [],
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addOrIncrementCart: (state, action) => {
            const product = action.payload;
            const exists = state.cart.find((item) => item.id === product.id);

            if (exists) {
                
                exists.quantity += 1;
            } else {
                state.cart.push({ 
                    ...product, 
                    quantity: 1, 
                    cartItemId: Date.now() + Math.random() 
                });
            }
        },
        
        removeOrDecrementCart: (state, action) => {
            const productId = action.payload;
            const target = state.cart.find((item) => item.id === productId);

            if (!target) return;

            if (target.quantity === 1) {
                state.cart = state.cart.filter((item) => item.id !== productId);
            } else {
        
                target.quantity -= 1;
            }
        },

        removeItemCompletely: (state, action) => {
            const productId = action.payload;
            state.cart = state.cart.filter((item) => item.id !== productId);
        },
    },
});

export const { 
    addOrIncrementCart, 
    removeOrDecrementCart, 
    removeItemCompletely 
} = cartSlice.actions;

export default cartSlice.reducer;
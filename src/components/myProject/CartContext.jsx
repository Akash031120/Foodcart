// import React, { createContext, useState, useContext } from 'react';

// const CartContext = createContext();

// export const useCartContext = () => {
//     return useContext(CartContext);
// };

// export const CartProvider = ({ children }) => {
//     const [cart, setCart] = useState([]);

//     const addToCart = (product) => {
//         const cartItem = { 
//             ...product, 
//             cartItemId: Date.now() + Math.random() 
//         };
//         setCart((prevCart) => [...prevCart, cartItem]);
//     };

//     const removeOneFromCart = (instanceId) => {
//         setCart((prevCart) => prevCart.filter((item) => item.cartItemId !== instanceId));
//     };
    
//     const contextValue = {
//         cart,
//         setCart, 
//         addToCart,
//         removeOneFromCart, 
//         removeOneFromCart: removeOneFromCart, 
//     };

//     return (
//         <CartContext.Provider value={contextValue}>
//             {children}
//         </CartContext.Provider>
//     );
// };
















import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export const useCartContext = () => {
    return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const addOrIncrementCart = (product) => {
        setCart((prevCart) => {
            const exists = prevCart.find((item) => item.id === product.id);

            if (exists) {
                return prevCart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                return [
                    ...prevCart,
                    { ...product, quantity: 1, cartItemId: Date.now() + Math.random() },
                ];
            }
        });
    };

    const removeOrDecrementCart = (productId) => {
        setCart((prevCart) => {
            const target = prevCart.find((item) => item.id === productId);

            if (!target) return prevCart;

            if (target.quantity === 1) {
                return prevCart.filter((item) => item.id !== productId);
            } else {
                return prevCart.map((item) =>
                    item.id === productId
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                );
            }
        });
    };

    const removeItemCompletely = (productId) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
    };

    const contextValue = {
        cart,
        setCart,
        addToCart: addOrIncrementCart,
        removeOneFromCart: removeOrDecrementCart, 
        removeItemCompletely, 
    };

    return (
        <CartContext.Provider value={contextValue}>
            {children}
        </CartContext.Provider>
    );
};
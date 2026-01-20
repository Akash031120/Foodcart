import React, { useEffect, useState } from 'react';
import './cart.css';
import { useSelector, useDispatch } from 'react-redux'; 
import { removeItemCompletely } from './cartSlice';
import { useNavigate } from 'react-router-dom';

export const Cart = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const cart = useSelector((state) => state.cart.cart); 
    
    const [total , setTotal] = useState(0);

    const handleGoHome = () => {
        navigate('/'); 
    };

    useEffect(() => {
        const cartTotal = cart.reduce((acc, curr) => 
            acc + (parseFloat(curr.amt) * curr.quantity), 
            0
        );
        setTotal(cartTotal);
    }, [cart]);

    const handleRemoveCompletely = (productId) => {
        dispatch(removeItemCompletely(productId));
    };

    return (
        <>
            <h1> Cart Products</h1>
            
            <button 
                className='btnGoHome' 
                onClick={handleGoHome}
                style={{
                    padding: '10px 20px', 
                    margin: '15px 0', 
                    cursor: 'pointer',
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px'
                }}
            >
                Go Back to Shopping
            </button>

            <div className='cart-container'>
                {cart.length === 0 ? (
                    <p>Your cart is empty.</p>
                ) : (
                    cart.map((product) => (
                        <div className="cart-product" key={product.id}> 
                            <div className="img"> 
                                <img src={product.pic} alt={product.name} />
                            </div>
                            <div className="cart-product-details">
                                <h3>{product.name}</h3>
                                <p>Shop: {product.shop}</p>
                                <p>Price Rs: {product.amt} x {product.quantity}</p> 
                                
                                <button onClick={() => handleRemoveCompletely(product.id)}>
                                    Remove Completely
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div> 
            <h2 className='cart-amt'>Total Amount Rs: {total.toFixed(2)}</h2>
        </>
    )
}
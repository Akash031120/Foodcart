import React from 'react';
import './product.css';
import { useSelector, useDispatch } from 'react-redux';
import { addOrIncrementCart, removeOrDecrementCart } from './cartSlice';
import { useNavigate } from 'react-router-dom';

export const Product = ({ product }) => { 
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const cart = useSelector((state) => state.cart.cart);
    const productInCart = cart.find((item) => item.id === product.id);

    const handleAddToCart = () => {
        dispatch(addOrIncrementCart(product));
    };
    
    const handleBuyNow = () => {
        if (!productInCart) {
            dispatch(addOrIncrementCart(product));
        }
        navigate('/Cart'); 
    };

    const handleRemoveCart = () => {
        dispatch(removeOrDecrementCart(product.id));
    } ; 

    return (
        <div className='product'>
            <div className="img">
                <img src={product.pic} alt={product.name} />
            </div>
            <div className="details">
                <h3>{product.name}</h3>
                <p>Price RS:{product.amt}</p>
                
                {productInCart && (
                    <p style={{ fontWeight: 'bold' }}>Quantity: {productInCart.quantity}</p>
                )}
                
                <div >
                    
                    {productInCart ? (
                        <button onClick={handleAddToCart}>
                            Add More (+1)
                        </button>
                    ) : (
                        <button onClick={handleAddToCart}>
                            Add to Cart
                        </button>
                    )}

                    {productInCart && (
                        <button className='btnRemove' onClick={handleRemoveCart}>
                            Remove One (-1)
                        </button>
                    )}
                    
                    <span className='Buy'> 
                        <button onClick={handleBuyNow}>
                            Buy Now 
                        </button> 
                    </span>
                </div>
            </div>
        </div>
    )
}
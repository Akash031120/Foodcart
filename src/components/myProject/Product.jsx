// import React from 'react';
// import './product.css';
// import { useCartContext } from './CartContext'; 
// import { useNavigate } from 'react-router-dom'; 
// export const Product = ({ product }) => { 
//     const { cart, addToCart, removeOneFromCart } = useCartContext();
//     const navigate = useNavigate(); 

//     const handleAddCart = () => {
//         addToCart(product);
//         navigate('/Cart'); 
//     };
    
//     const handleRemoveCart = () => {
//         removeOneFromCart(product.id);
//     } ;

//     const isInCart = cart.some((item) => item.theid === product.id);

//     return (
//         <div className='product'>
//             <div className="img">
//                 <img src={product.pic} alt={product.name} />
//             </div>
//             <div className="details">
//                 <h3>{product.name}</h3>
//                 <p>Price RS:{product.amt}</p>
//                 {isInCart ? (
//                     <button className='btnRemove' onClick={handleRemoveCart}>
//                         Remove Last {product.name}
//                     </button>
//                 ) : (
//                     <button onClick={handleAddCart}>
//                         Add to Cart
//                     </button>
//                 )}
//             </div>
//         </div>
//     )
// }













import React from 'react';
import './product.css';
import { useCartContext } from './CartContext';
import { useNavigate } from 'react-router-dom';

export const Product = ({ product }) => { 
    const { cart, addToCart, removeOneFromCart } = useCartContext();
    const navigate = useNavigate();

    const productInCart = cart.find((item) => item.id === product.id);

    const handleAddToCart = () => {
        addToCart(product);
        console.log(`Added/Incremented: ${product.name}`);
    };
    
    const handleBuyNow = () => {
        
      
        
        navigate('/Cart'); 
    };

    const handleRemoveCart = () => {
        removeOneFromCart(product.id);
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
                            Remove One  (-1)
                        </button>
                    )}
                    
                  <span className='Buy'> <button 
                        onClick={handleBuyNow}>
                        Buy Now 
                    </button> </span> 
                   
                </div>    
            </div>
        </div>
    )
}
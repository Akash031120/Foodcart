

import React from 'react';
import { useProductContext } from './ProductContext'; 

const ProductDetails = () => {
    const { selectedProductId, products, setCurrentPage } = useProductContext();
    
    const product = products.find(p => p.id === selectedProductId);

    if (!product) {
        return (
            <div className="product-details-container">
                <p className="error-message">
                    Error: Product data not found or no product selected.
                    <button className="back-btn" onClick={() => setCurrentPage('dashboard')}>
                        &larr; Go to Dashboard
                    </button>
                </p>
            </div>
        );
    }

    return (
        <div className="product-details-container">
            <button className="back-btn" onClick={() => setCurrentPage('dashboard')}>
                <b>&larr;</b> Back to Dashboard
            </button>
            <h2 className="details-title">Product Details: {product.name}</h2>
            <div className="detail-card">
                <img src={product.image} alt={product.name} className="detail-image-large" />
                <div className="detail-info">
                    <p><strong>Product Name:</strong> {product.name}</p>
                    <p><strong>ID:</strong> {product.id}</p>
                    <p><strong>Price:</strong> ${parseFloat(product.price).toFixed(2)}</p>
                    <p><strong>Stock Quantity:</strong> {product.stock}</p>
                    <p><strong>Supplier:</strong> {product.supplier}</p>
                </div>
            </div>
            {/* <p className="note-message"><span className='moral'>MORAL:</span><b>Failure</b> is not the opposite of <b>SUCCESS</b> it's Part of <b>SUCCESS</b></p> */}
        </div>
    );
};

export default ProductDetails;
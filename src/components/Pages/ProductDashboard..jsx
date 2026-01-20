import React, { useState } from 'react';
import { useProductContext } from './ProductContext'; 


const EditProductForm = ({ product, editProduct, setIsEditing }) => {
    const [name, setName] = useState(product.name);
    const [price, setPrice] = useState(product.price);
    const [stock, setStock] = useState(product.stock);
    const [supplier, setSupplier] = useState(product.supplier);
    const [validationError, setValidationError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const parsedPrice = parseFloat(price);
        const parsedStock = parseInt(stock, 10);

        if (!name || parsedPrice <= 0 || isNaN(parsedPrice) || parsedStock < 0 || isNaN(parsedStock) || !supplier) {
            setValidationError('Valid fields required: name, price (>0), stock (>=0), supplier.');
            return;
        }
        setValidationError('');

        editProduct(product.id, name, parsedPrice, parsedStock, supplier);
        setIsEditing(false);
    };

    return (
        <div className="product-detail-update">
            <h3 className="update-heading">Update Product Details</h3>
            <form className="edit-form-popup" onSubmit={handleSubmit}>
                <label>Product Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />

                <label>Price ($)</label>
                <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} min="0.01" step="0.01" required />

                <label>Stock</label>
                <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} min="0" step="1" required />

                <label>Supplier</label>
                <input type="text" value={supplier} onChange={(e) => setSupplier(e.target.value)} required />

                <div className="form-actions">
                    <button type="submit" className='save-button'>Save</button>
                    <button type="button" className='cancel-button' onClick={() => setIsEditing(false)}>Cancel</button>
                </div>
                {validationError && <p className="error-message-edit">{validationError}</p>}
            </form>
        </div>
    );
};


const ProductItem = ({ product, deleteProduct, editProduct }) => {
    const [isEditing, setIsEditing] = useState(false);
    
    const { setSelectedProductId, setCurrentPage } = useProductContext(); 

    const handleViewDetails = () => {
        setSelectedProductId(product.id);
        setCurrentPage('details');
    };

    return (
        <>
            <div className="product-card">
                <img src={product.image} alt={product.name} className="product-image" onClick={handleViewDetails} />
                <div className="product-info" onClick={handleViewDetails}>
                    <span className="product-name">{product.name}</span>
                    <span className="product-description">{`$${product.price.toFixed(2)} | Stock: ${product.stock} | Supplier: ${product.supplier}`}</span>
                </div>
                <div className="product-actions">
                    <button onClick={() => setIsEditing(true)} className="action-button edit">Edit</button>
                    <button onClick={handleViewDetails} className="action-button view" >View Details </button>
                    <button onClick={() => deleteProduct(product.id)} className="action-button delete">Delete</button>
                </div>
            </div>

            {isEditing && ( 
                <div className="modal-overlay">
                    <EditProductForm
                        product={product}
                        editProduct={editProduct}
                        setIsEditing={setIsEditing}
                    />
                </div>
            )}
        </>
    );
};

const ProductList = ({ products, deleteProduct, editProduct }) => {
    if (products.length === 0) {
        return <p className="no-products-msg">No products in inventory.</p>;
    }

    return (
        <div className="product-grid">
            {products.map(product => (
                <ProductItem
                    key={product.id}
                    product={product}
                    deleteProduct={deleteProduct}
                    editProduct={editProduct}
                />
            ))}
        </div>
    );
};


const ProductDashboard = ({ products, deleteProduct, editProduct, totalStockValue, lowStockCount, downloadProductData }) => {
    return (
        <div className="inventory-dashboard">
            <h2 className="section-title">Product Inventory Dashboard</h2>
            <div className="summary-cards">
                <div className="card">Total Products: {products.length}</div>
                <div className="card low-stock-card">Low Stock:{lowStockCount}</div>
                <div className="card">Total Value: ${totalStockValue}</div>
        </div> 	
            
            {/* <button onClick={downloadProductData} className=" export-button">
                Export to JSON 
            </button> */}
            
            

            <ProductList
                products={products}
                deleteProduct={deleteProduct}
                editProduct={editProduct}
            />
        </div>
    );
};

export default ProductDashboard;



















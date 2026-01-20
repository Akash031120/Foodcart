import React, { useState } from 'react';

const ProductForm = ({ addProduct }) => {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [stock, setStock] = useState(''); 
    const [supplier, setSupplier] = useState(''); 
    const [validationError, setValidationError] = useState('');

    const [imageFile, setImageFile] = useState(null); 
    const [imageUrl, setImageUrl] = useState('');

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setImageFile(e.target.files[0]);
            setImageUrl(URL.createObjectURL(e.target.files[0]));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const parsedPrice = parseFloat(price);
        const parsedStock = parseInt(stock, 10);
        
        if (!name || parsedPrice <= 0 || isNaN(parsedPrice) || parsedStock < 0 || isNaN(parsedStock) || !supplier) {
            setValidationError('Please enter a valid name, price (>0), stock (>=0), and supplier.');
            return;
        }
        setValidationError('');
        
        addProduct({ 
            name, 
            price: parsedPrice, 
            stock: parsedStock, 
            supplier, 
            image: imageUrl || 'https://via.placeholder.com/100x100?text=No+Image' 
        });

        setName('');
        setPrice('');
        setStock('');
        setSupplier('');
        setImageFile(null);
        setImageUrl('');
    };

    return (
        <div className="add-product-page-container">
            <div className="form-container">
            <h3 className="form-title"> 	Add New Product</h3>
            <form className="add-form" onSubmit={handleSubmit}>
                <input type="text" placeholder="Product Name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} min="0.01" step="0.01" required />
                <input type="number" placeholder="Stock Quantity" value={stock} onChange={(e) => setStock(e.target.value)} min="0" step="1" required />
                <input type="text" placeholder="Supplier Name" value={supplier} onChange={(e) => setSupplier(e.target.value)} required />
                
                <label className="file-upload-label">
                    {imageFile ? imageFile.name : 'Choose Product Image (Optional)'}
                    <input 
                        type="file" 
                        onChange={handleFileChange} 
                        accept="image/*"
                        className="file-input"
                    />
                </label>
                
                <button type="submit" className="save-button">Add Product</button>
            </form>
            {validationError && <p className="error-message">{validationError}</p>}
            </div>
        </div>
    );
};

export default ProductForm;
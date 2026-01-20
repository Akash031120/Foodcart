import React, { useState } from "react";
import data from '../../assets/Products.json';
import { NewProduct } from "../../Newproduct";


export const Homeone = () => { 
    const [products] = useState(data); 

    return (
        <div className="product-container">
            {products.map((product) => (
                <Product 
                    key={product.id} 
                    product={product} 
                />
            ))}
        </div>
    );
};
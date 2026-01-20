import React, {useState} from "react";
import'./Cart.css';
import {data} from '../../data/dataset.js';
// import { useState } from 'react';

export default function Cart () {
    const [totalNoofproducts, setTotalNoOfproducts] = useState(data. length);

    const [products, setProducts] = useState(data);

    const handleDelete =(id) =>{
        // console.log("delete")
        const updateproducts = products.filter((x)=>x.id !==id);
        // console.log("data",updateproducts)
        setProducts(updateproducts);
        setTotalNoOfproducts(updateproducts.length);
    };

    const handleDeleteAll = () =>{
        console.log("delete all")
        setProducts([]);
        setTotalNoOfproducts (0);
        
    };
    const handleReset =()=>{
        setProducts(data);
        setTotalNoOfproducts(data.length)
    };

    return (
        <div className="cards">
            <h1>Items in Cart:{totalNoofproducts}  </h1>
            {products.map((product,i) => {
              return (
                <div className="card">
                    <p key={i}>
                        {product.name}, Rs.{product.price}
                    </p>
                    <button className="btn-delete" onClick={() =>{
                        handleDelete(product.id);
                    }}
                    >Delete</button>
                 </div>  
                 
              );
            })}
            <button onClick={handleDeleteAll}>Delete All</button> 
            <button onClick={handleReset}>Reset</button> 
                
        </div>
    );
} 
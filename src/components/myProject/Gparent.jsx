import React from 'react';
import "./Gparent.css";
import { Link } from "react-router-dom";

export const Gparent = () => {
  return (
    <div className='navbar'>
      <div className="Logo"> Food Cart<span className='akash'></span></div>
        <ul>
         
        <li> 
            <Link to={"/"}>Home</Link>
        </li>
        <li>
             <Link to={"/Cart"}>ViewCart</Link>
        </li> 
      
      </ul>
    </div>
  );
};
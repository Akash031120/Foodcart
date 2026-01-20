import React from "react";
import { Link } from "react-router-dom";


const Navbar = () => {
  return (
    <div>
      <nav>
        <h1>Grony</h1>
        <ul>
    
              <Link to="/">Home</Link>
              <Link to="/user">User</Link>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
        
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;

// // import React from "react";


// // div class="mt-4">
// //  <h5 class="mb-3">Current Tasks:</h5>
// //  <table class="table table-bordered table-striped">
// //  <thead>
// //  <tr>
// //  <th>S.NO</th>
// //  <th>Name</th>
// //  <th>Status</th>
// //  <th>Toggle Status</th>
// //  <th>Delete</th>
// //  </tr>
// //  </thead>
// //  <tbody id="taskList">
// // </tbody>
// //  </table>
// // </div>
// //  </div>
// //  </div>
// // </div>

// // export default




// import React, { useReducer, useState } from 'react';
// // import './Akash.css';

// // --- 1. Custom Hook: useProducts (Abstraction) ---
// // Simulates product CRUD logic and uses useReducer internally
// const productReducer = (state, action) => {
//   switch (action.type) {
//     case 'ADD_PRODUCT':
//       // Assign a simple ID and add to the list
//       const newProduct = { ...action.payload, id: Date.now() };
//       return [...state, newProduct];
//     case 'DELETE_PRODUCT':
//       return state.filter(product => product.id !== action.payload.id);
//     // Add other cases like 'EDIT_PRODUCT' here for the full project
//     default:
//       return state;
//   }
// };

// const useProducts = (initialProducts = []) => {
//   const [products, dispatch] = useReducer(productReducer, initialProducts);

//   const addProduct = (product) => {
//     dispatch({ type: 'ADD_PRODUCT', payload: product });
//   };

//   const deleteProduct = (id) => {
//     dispatch({ type: 'DELETE_PRODUCT', payload: { id } });
//   };
  
//   // Return the state and action handlers
//   return { products, addProduct, deleteProduct };
// };

// // --- 2. Add Product Form Component ---
// const ProductForm = ({ addProduct }) => {
//   const [name, setName] = useState('');
//   const [price, setPrice] = useState('');
//   const [validationError, setValidationError] = useState('');

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!name || parseFloat(price) <= 0) {
//       setValidationError('Please enter a valid name and price.');
//       return;
//     }
//     setValidationError('');
    
//     // Call the custom hook function
//     addProduct({ name, price: parseFloat(price) });

//     // Reset form
//     setName('');
//     setPrice('');
//   };

//   return (
//     <div className="form-container">
//       <h3>➕ Add New Product</h3>
//       <form onSubmit={handleSubmit}>
//         <input 
//           type="text" 
//           placeholder="Product Name" 
//           value={name} 
//           onChange={(e) => setName(e.target.value)} 
//         />
//         <input 
//           type="number" 
//           placeholder="Price" 
//           value={price} 
//           onChange={(e) => setPrice(e.target.value)} 
//         />
//         <button type="submit">Add Product</button>
//       </form>
//       {validationError && <p className="error">{validationError}</p>}
//     </div>
//   );
// };

// // --- 3. Product List Component ---
// const ProductList = ({ products, deleteProduct }) => {
//   if (products.length === 0) {
//     return <p>No products in inventory.</p>;
//   }

//   return (
//     <ul className="product-list">
//       {products.map(product => (
//         <li key={product.id} className="product-item">
//           **{product.name}** - ${product.price.toFixed(2)}
//           <button onClick={() => deleteProduct(product.id)} className="delete-btn">Delete</button>
//         </li>
//       ))}
//     </ul>
//   );
// };

// // --- 4. Main App Component (Simple Dashboard) ---
// const App = () => {
//   // Initialize and use the custom hook
//   const { products, addProduct, deleteProduct } = useProducts([
//     { id: 101, name: 'Laptop', price: 1200.00 },
//     { id: 102, name: 'Mouse', price: 25.50 }
//   ]);

//   return (
//     <div className="dashboard-container">
//       <h1>📦 Product Inventory Dashboard</h1>
      
//       <div className="summary-section">
//         Total Products: **{products.length}**
//       </div>
      
//       <hr />

//       <div className="content-area">
//         <ProductForm addProduct={addProduct} />
        
//         <div className="product-list-section">
//           <h2>Product List</h2>
//           <ProductList products={products} deleteProduct={deleteProduct} />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;




// Edit button add in the  code





// import React, { useReducer, useState } from 'react';
// import './Akash.css';

// // --- Reducer Logic ---

// const productReducer = (state, action) => {
//   switch (action.type) {
//     case 'ADD_PRODUCT':
//       const newProduct = { ...action.payload, id: Date.now() };
//       return [...state, newProduct];
      
//     case 'DELETE_PRODUCT':  
//       return state.filter(product => product.id !== action.payload.id);
      
//     case 'EDIT_PRODUCT':
//       return state.map(product =>
//         product.id === action.payload.id
//           ? { ...product, name: action.payload.name, price: action.payload.price }
//           : product
//       );
      
//     default:
//       return state;
//   }
// };

// // --- Custom Hook ---

// const useProducts = (initialProducts = []) => {
//   const [products, dispatch] = useReducer(productReducer, initialProducts);

//   const addProduct = (product) => {
//     dispatch({ type: 'ADD_PRODUCT', payload: product });
//   };

//   const deleteProduct = (id) => {
//     dispatch({ type: 'DELETE_PRODUCT', payload: { id } });
//   };
  
//   const editProduct = (id, newName, newPrice) => {
//     dispatch({ type: 'EDIT_PRODUCT', payload: { id, name: newName, price: newPrice } });
//   };

//   return { products, addProduct, deleteProduct, editProduct };
// };

// // --- Product Form (for Adding) ---

// const ProductForm = ({ addProduct }) => {
//   const [name, setName] = useState('');
//   const [price, setPrice] = useState('');
//   const [validationError, setValidationError] = useState('');

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!name || parseFloat(price) <= 0 || isNaN(parseFloat(price))) {
//       setValidationError('Please enter a valid name and price greater than 0.');
//       return;
//     }
//     setValidationError('');
    
//     addProduct({ name, price: parseFloat(price) });

//     setName('');
//     setPrice('');
//   };

//   return (
//     <div className="form-container">
//       <h3>➕ Add New Product</h3>
//       <form onSubmit={handleSubmit}>
//         <input 
//           type="text" 
//           placeholder="Product Name" 
//           value={name} 
//           onChange={(e) => setName(e.target.value)} 
//           required
//         />
//         <input 
//           type="number" 
//           placeholder="Price" 
//           value={price} 
//           onChange={(e) => setPrice(e.target.value)}
//           min="0.01"
//           step="0.01"
//           required
//         />
//         <button type="submit">Add Product</button>
//       </form>
//       {validationError && <p className="error">{validationError}</p>}
//     </div>
//   );
// };

// // --- Edit Form Component ---

// const EditProductForm = ({ product, editProduct, setIsEditing }) => {
//   const [name, setName] = useState(product.name);
//   const [price, setPrice] = useState(product.price);
//   const [validationError, setValidationError] = useState('');

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const parsedPrice = parseFloat(price);

//     if (!name || parsedPrice <= 0 || isNaN(parsedPrice)) {
//       setValidationError('Please enter a valid name and price greater than 0.');
//       return;
//     }
//     setValidationError('');
    
//     editProduct(product.id, name, parsedPrice);
//     setIsEditing(false); // Close the form after submission
//   };

//   return (
//     <form className="edit-form" onSubmit={handleSubmit}>
//         <input 
//             type="text" 
//             value={name} 
//             onChange={(e) => setName(e.target.value)} 
//             required
//         />
//         <input 
//             type="number" 
//             value={price} 
//             onChange={(e) => setPrice(e.target.value)}
//             min="0.01"
//             step="0.01"
//             required
//         />
//         <button type="submit">Save</button>
//         <button type="button" onClick={() => setIsEditing(false)}>Cancel</button>
//     </form>
//   );
// };


// // --- Product Item Component (handles the edit state) ---

// const ProductItem = ({ product, deleteProduct, editProduct }) => {
//     const [isEditing, setIsEditing] = useState(false);

//     if (isEditing) {
//         return (
//             <li className="product-item editing">
//                 <EditProductForm 
//                     product={product} 
//                     editProduct={editProduct} 
//                     setIsEditing={setIsEditing} 
//                 />
//             </li>
//         );
//     }
    
//     return (
//         <li key={product.id} className="product-item">
//             {product.name} - **${product.price.toFixed(2)}**
//             <div>
//                 <button 
//                     onClick={() => setIsEditing(true)} 
//                     className="edit-btn"
//                 >
//                     ✏️ Edit
//                 </button>
//                 <button 
//                     onClick={() => deleteProduct(product.id)} 
//                     className="delete-btn"
//                 >
//                     ❌ Delete
//                 </button>
//             </div>
//         </li>
//     );
// };

// // --- Product List ---

// const ProductList = ({ products, deleteProduct, editProduct }) => {
//   if (products.length === 0) {
//     return <p>No products in inventory.</p>;
//   }

//   return (
//     <ul className="product-list">
//       {products.map(product => (
//         <ProductItem 
//             key={product.id} 
//             product={product} 
//             deleteProduct={deleteProduct} 
//             editProduct={editProduct} 
//         />
//       ))}
//     </ul>
//   );
// };

// // --- Main App Component ---

// const App = () => {

//   // Initial dummy data for testing the edit/delete functionality
//   const { products, addProduct, deleteProduct, editProduct } = useProducts([
//     { id: 101, name: 'Laptop', price: 1200.00 },
//     { id: 102, name: 'Mouse', price: 25.50 }
//   ]);

//   return (
//     <div className="dashboard-container">
//       <h1>📦 Product Inventory Dashboard</h1>
      
//       <div className="summary-section">
//         Total Products: **{products.length}**
//       </div>
      
//       <hr />

//       <div className="content-area">
//         <ProductForm addProduct={addProduct} />
        
//         <div className="product-list-section">
//           <h2>Product List</h2>
//           <ProductList 
//             products={products} 
//             deleteProduct={deleteProduct} 
//             editProduct={editProduct} // Pass the new edit function
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;
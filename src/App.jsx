// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import {BrowserRouter, Routes, Route } from "react-router-dom";

// import User from './components/Pages/User';
// import About from './components/Pages/About';
// import Contact from './components/Pages/LogIn';
// import './App.css'
// // import Cart from './components/state/Cart'
// // import UseEffectExample from './components/effect/useeffectexample'
// // import GithubUsers from './components/effect/GithubUsers'
// import Akash from './components/LiftStateUp/Akash'
// import Akash from './components/LiftStateUp/Akash'
// import Event from './components/HandleEvent/Event'
// import Rendering from './components/Conditional Rendering/Rendering'
// import Controlled from './components/working with Form/Controlled'
// import ContextHooks from './components/working with Form/ContextHooks'
// import Dhuttu from './components/Dhuttu/Dhuttu'
// import SignupForm from './components/working with Form/Formik'
// import Navbar from './components/Router/Navbar';
// import Users1 from './components/Pages/Users1';
// import Error from './components/Router/Error';

// import Project from './components/New Project/Project'
// import Handleinput from './components/working with Form/Handleinput'


// function App() {
  // const [count, setCount] = useState(0)

  // return (
    // <>

{/* <BrowserRouter> */}
{/* <Navbar/> */}
{/* <Routes> */}
  {/* <Route path="/"  element={<Home/>} /> */}

    {/* <Route path="/user"  element={<User/>} />
    <Route path="/users1/:usersname"  element={<Users1/>} />    
     <Route path="/about"  element={<About/>} /> 
      <Route path="/contact"  element={<Contact/>} /> 
      <Route path="*"  element={<Error/>} />  */}
{/* </Routes> */}
{/* </BrowserRouter> */}

{/* <Project/> */}


  
{/*   <Cart/> */}
     {/* <UseEffectExample/> */}
     {/* <GithubUsers/> */}
    {/* <Akash/> */}
    {/* <Event/> */}
    {/* <Rendering/> */}
    {/* <Controlled/> */}
    {/* <ContextHooks/> */}
    {/* <Dhuttu/> */}
    {/* <SignupForm/> */}
    {/* <Handleinput/> */}
    // <Home/>
    // <LogIn/>
    
  //  </>
//  )
//  }

//  export default App


// // import React ,{ useState } from 'react';

// // function App () {

// // const [count, setCount] = useState (0) ;


// //   return (
// //     <div>
// //       <h1>Counter:{count}</h1>
// //       <button onClick={()=>setCount(count+1)}>Increment</button>
// //       <button onClick={()=>setCount(count-1)}>Decrement</button><br/>
// //       <button onClick={()=>setCount(0)}>Reset</button>

// //     </div>
// //   )

// }

// export default App



// import React from 'react'
// import ParentComponent from './components/LiftStateUp/Akash'

// const App = () => {
//   return (
//     <div>
//       <ParentComponent/>
//     </div>
//   )
// }

// export default App







// import Home from './components/Pages/Home';
// import LogIn from './components/Pages/LogIn';


// function App() {

//    return (
//     <>

    

//       {/* <Home/> */}
//     <LogIn/>
    
//    </>

//     )
//  }

//  export default App







// import React, { useState } from 'react';
//  import Home from './components/Pages/Home';
//  import LogIn from './components/Pages/LogIn';
//  import User from './components/Pages/User';
 

// const App = () => {
//   const [isLoggedIn, setIsLoggedIn] = useState(false); 

//   const handleLogin = () => {
//     setIsLoggedIn(true);
//   };

//   const handleLogout = () => {
//     setIsLoggedIn(false);
//   };
  
//   if (!isLoggedIn) {
//     return <LogIn onLogin={handleLogin} />;
//   }

//   return <Home handleLogout={handleLogout} />;
  

  

  
// };

// export default App;





























// import React, { useReducer, useState, useCallback } from 'react';
// import ProductForm from './components/Pages/ProductForm'; 
// import ProductDashboard from './components/Pages/ProductDashboard.'; 
// import ProductDetails from './components/Pages/ProductDetails'; 
// import LoginPage from './components/Pages/LoginPage'; 
// import './components/Pages/Akash.css'; 
// import './components/Pages/LoginPage.css';

// const useAuth = (setCurrentPage) => {
//     const [isLoggedIn, setIsLoggedIn] = useState(false);

//     const handleLoginSuccess = useCallback(() => {
//         setIsLoggedIn(true);
//         setCurrentPage('dashboard'); 
//     }, [setCurrentPage]); 

//     const handleLogout = () => {
//         setIsLoggedIn(false);
//         setCurrentPage('dashboard'); 
//     };

//     return { isLoggedIn, handleLoginSuccess, handleLogout };
// };



// const productReducer = (state, action) => {
//  switch (action.type) {
//     case 'ADD_PRODUCT':
//       if (!action.payload.name || action.payload.price <= 0 || action.payload.stock < 0 || !action.payload.supplier) {
//         return state; 
//      }
//      const newProduct = { ...action.payload, id: action.payload.id, image: action.payload.image || 'https://via.placeholder.com/100x100?text=Product' };
//       return [...state, newProduct]; 
//       case 'DELETE_PRODUCT': 
//        return state.filter(product => product.id !== action.payload.id);

//       case 'EDIT_PRODUCT':
//         return state.map(product =>
//            product.id === action.payload.id 
//              ? { 
//               ...product, 
//                name: action.payload.name, 
//                price: action.payload.price, 
//                stock: action.payload.stock, 
//                supplier: action.payload.supplier,
//                image: action.payload.image || product.image 
//  }
//  : product
//  );
 
//  default:
//  return state;
//  }
// };

// const useProducts = (initialProducts = []) => {
//  const [products, dispatch] = useReducer(productReducer, initialProducts);

//  const addProduct = (product) => {
//  dispatch({ type: 'ADD_PRODUCT', payload: product });
//  };

//  const deleteProduct = (id) => {
//    dispatch({ type: 'DELETE_PRODUCT', payload: { id } });
//  };
 
//  const editProduct = (id, newName, newPrice, newStock, newSupplier) => {
//       dispatch({ 
//        type: 'EDIT_PRODUCT', 
//         payload: { 
//            id, 
//           name: newName, 
//            price: newPrice, 
//         stock: newStock, 
//          supplier: newSupplier 
//  } 
// });
//  };

//  return { products, addProduct, deleteProduct, editProduct };
// };


// const initialData = []; 


// const App = () => {
//     const [currentPage, setCurrentPage] = useState('dashboard');
    
//     const { isLoggedIn, handleLoginSuccess, handleLogout } = useAuth(setCurrentPage);
    
//      const { products, addProduct, deleteProduct, editProduct } = useProducts(initialData);
//      const [selectedProductId, setSelectedProductId] = useState(null); 
 
//      const selectedProduct = products.find(p => p.id === selectedProductId);


//      const totalStockValue = products.reduce((total, product) => 
//   total + (product.price * product.stock), 0
//  ).toFixed(2);
 
//    const lowStockCount = products.filter(product => product.stock < 10).length;

//  const handleAddProductAndNavigate = (newProductData) => {
//         const newProductId = Date.now(); 
 
//  addProduct({...newProductData, id: newProductId}); 

//  setSelectedProductId(newProductId); 
//       setCurrentPage('details');
// };

//          const renderContent = () => {
//           if (currentPage === 'addProduct') {
//               return (
//  <ProductForm addProduct={handleAddProductAndNavigate} />
//     );
//  }

//                if (currentPage === 'details' && selectedProduct) {
//  return (
//    <ProductDetails 
//  product={selectedProduct} 
//  setCurrentPage={setCurrentPage}
//  />
//  );
//  }

//  return (
//  <ProductDashboard
//                 products={products}
//                  deleteProduct={deleteProduct}
//                  editProduct={editProduct} 
//                  totalStockValue={totalStockValue}
//                   lowStockCount={lowStockCount}
//  />
//  );
// };
//      if (!isLoggedIn) {
//        return (
//             <div className="App">
//       <LoginPage onLoginSuccess={handleLoginSuccess} />
//  </div>
//  );
//  }

//  return (
//  <div className="dashboard-container">
//  <header className="app-header">
//  <h1>  Inventory Product Dashboard</h1>
//  <button className="logout-btn" onClick={handleLogout}> Logout</button>
//  </header>
 
//  <main className="app-main">
//  <aside className="sidebar">
//  <h2 className="sidebar-title">Navigation</h2>
//  <ul className="component-list">
// <li>
//  <button 
// className={`component-btn ${currentPage === 'dashboard' ? 'active-btn' : ''}`}
//  onClick={() => setCurrentPage('dashboard')}
//  >
//   Dashboard (Home)
//  </button>
// </li>
// <li>
//  <button 
//  className={`component-btn ${currentPage === 'addProduct' ? 'active-btn' : ''}`} 
//  onClick={() => setCurrentPage('addProduct')}
//  >
//   Add New Product
//  </button>
// </li>
// <li>
//  <button className="component-btn" disabled={currentPage !== 'details'}>
//   Product Details
//  </button>
// </li>
//  </ul>
//  </aside>
 
//  <section className="content-area">
//  <nav className="breadcrumb">
// <span>Home /</span>
// <span>**{
//  currentPage === 'dashboard' ? 'Dashboard' : 
//  currentPage === 'addProduct' ? 'Add New Product' : 
//  'Product Details'
// }**</span>
//  </nav>


 
 
//  {renderContent()}

//  </section>
//  </main>

 
 
//  </div>
//  );
// };

// export default App;




















// import React, { useReducer, useState, useCallback } from 'react';
// import ProductForm from './components/Pages/ProductForm';
// import ProductDashboard from './components/Pages/ProductDashboard.';
// import ProductDetails from './components/Pages/ProductDetails';
// import LoginPage from './components/Pages/LoginPage';
// import { ProductContext } from './components/Pages/ProductContext'; 
// import './components/Pages/Akash.css';
// import './components/Pages/LoginPage.css';

// const useAuth = (setCurrentPage) => {
//     const [isLoggedIn, setIsLoggedIn] = useState(false);

//     const handleLoginSuccess = useCallback(() => {
//         setIsLoggedIn(true);
//         setCurrentPage('dashboard');
//     }, [setCurrentPage]);

//     const handleLogout = () => {
//         setIsLoggedIn(false);
//         setCurrentPage('dashboard');
//     };

//     return { isLoggedIn, handleLoginSuccess, handleLogout };
// };


// const productReducer = (state, action) => {
//     switch (action.type) {
//         case 'ADD_PRODUCT':
//             if (!action.payload.name || action.payload.price <= 0 || action.payload.stock < 0 || !action.payload.supplier) {
//                 return state;
//             }
//             const newProduct = { ...action.payload, id: action.payload.id, image: action.payload.image || 'https://via.placeholder.com/100x100?text=Product' };
//             return [...state, newProduct];
//         case 'DELETE_PRODUCT':
//             return state.filter(product => product.id !== action.payload.id);

//         case 'EDIT_PRODUCT':
//             return state.map(product =>
//                 product.id === action.payload.id
//                     ? {
//                         ...product,
//                         name: action.payload.name,
//                         price: action.payload.price,
//                         stock: action.payload.stock,
//                         supplier: action.payload.supplier,
//                         image: action.payload.image || product.image
//                     }
//                     : product
//             );
//         default:
//             return state;
//     }
// };

// const useProducts = (initialProducts = []) => {
//     const [products, dispatch] = useReducer(productReducer, initialProducts);

//     const addProduct = (product) => {
//         dispatch({ type: 'ADD_PRODUCT', payload: product });
//     };

//     const deleteProduct = (id) => {
//         dispatch({ type: 'DELETE_PRODUCT', payload: { id } });
//     };

//     const editProduct = (id, newName, newPrice, newStock, newSupplier) => {
//         dispatch({
//             type: 'EDIT_PRODUCT',
//             payload: {
//                 id,
//                 name: newName,
//                 price: newPrice,
//                 stock: newStock,
//                 supplier: newSupplier
//             }
//         });
//     };

//     return { products, addProduct, deleteProduct, editProduct };
// };


// const initialData = [  {
// //     "name": "Watch",
// //     "price": 3000,
// //     "stock": 25,
// //     "supplier": "Sonota",
// //     "image": "https://th.bing.com/th/id/OIP.-D7SWDcg626rFWQGAsnAyQHaE8?w=312&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
// //     "id": 1764048257876
// //   },  {
// //     "name": "Apple 16Pro ",
// //     "price": 70000,
// //     "stock": 30,
// //     "supplier": "Apple Company",
// //     "image": "https://th.bing.com/th?q=Apple+16+Phone&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.5&pid=InlineBlock&rm=3&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247f",
// //     "id": 1764048257877
// //    },
// //   {
     
// //     "name": "Earbuds ",
// //     "price": 2000,
// //     "stock": 30,
// //     "supplier": "Boat",
// //     "image": "https://tse4.mm.bing.net/th/id/OIP.bacrnTIonF_-jhOssxveZwHaI8?pid=ImgDet&w=178&h=215&c=7&dpr=1.5&o=7&rm=3",
// //     "id": 1764048257878
  
//    }
//  ]
// ;


// const App = () => {
//     const [currentPage, setCurrentPage] = useState('dashboard');

//     const { isLoggedIn, handleLoginSuccess, handleLogout } = useAuth(setCurrentPage);

//     const { products, addProduct, deleteProduct, editProduct } = useProducts(initialData);

//     const [selectedProductId, setSelectedProductId] = useState(null);


//     const totalStockValue = products.reduce((total, product) =>
//         total + (product.price * product.stock), 0
//     ).toFixed(2);

//     const lowStockCount = products.filter(product => product.stock < 10).length;

//     const handleAddProductAndNavigate = (newProductData) => {
//         const newProductId = Date.now();

//         addProduct({...newProductData, id: newProductId});

//         setSelectedProductId(newProductId);
//         setCurrentPage('details');
//     };

//     const downloadProductData = () => {
//         const jsonContent = JSON.stringify(products, null, 2);
//         const blob = new Blob([jsonContent], { type: 'application/json' });
//         const url = URL.createObjectURL(blob);
//         const a = document.createElement('a');

//         a.href = url;
//         a.download = 'inventory_products_data.json';
        
//         document.body.appendChild(a);
//         a.click();
        
//         document.body.removeChild(a);
//         URL.revokeObjectURL(url);

//         alert('Product data downloaded successfully as inventory_products_data.json');
//     };

//     const renderContent = () => {
//         if (currentPage === 'addProduct') {
//             return (
//                 <ProductForm addProduct={handleAddProductAndNavigate} />
//             );
//         }

//         if (currentPage === 'details') { 
//             return (
//                 <ProductDetails 
//                 />
//             );
//         }

//         return (
//             <ProductDashboard
//                 products={products}
//                 deleteProduct={deleteProduct}
//                 editProduct={editProduct}
//                 totalStockValue={totalStockValue}
//                 lowStockCount={lowStockCount}
//                 downloadProductData={downloadProductData} 
//             />
//         );
//     };

//     if (!isLoggedIn) {
//         return (
//             <div className="App">
//                 <LoginPage onLoginSuccess={handleLoginSuccess} />
//             </div>
//         );
//     }

//     return (
//         <div className="dashboard-container">
//             <ProductContext.Provider value={{ selectedProductId, setSelectedProductId, setCurrentPage, products }}>
//                 <header className="app-header">
//                     <h1> Inventory Product Dashboard</h1>
//                     <button className="logout-btn" onClick={handleLogout}> Logout</button>
//                 </header>

//                 <main className="app-main">
//                     <aside className="sidebar">
//                         <h2 className="sidebar-title">Navigation</h2>
//                         <ul className="component-list">
//                             <li>
//                                 <button
//                                     className={`component-btn ${currentPage === 'dashboard' ? 'active-btn' : ''}`}
//                                     onClick={() => setCurrentPage('dashboard')}
//                                 >
//                                     Dashboard (Home)
//                                 </button>
//                             </li>
//                             <li>
//                                 <button
//                                     className={`component-btn ${currentPage === 'addProduct' ? 'active-btn' : ''}`}
//                                     onClick={() => setCurrentPage('addProduct')}
//                                 >
//                                     Add New Product 
//                                 {/* </button>
//                                   <button onClick={downloadProductData} className=" export-button">
//                                     Export to JSON  */}
//                                 </button>
//                             </li>
//                         </ul>
//                     </aside>

//                     <section className="content-area">
//                         <nav className="breadcrumb">
//                         </nav>

//                         {renderContent()}

//                     </section>
//                 </main>
//             </ProductContext.Provider>
//         </div>
//     );
// };

// export default App;














































// import React, { useState, useCallback } from 'react';
// import ProductForm from './components/Pages/ProductForm';
// import ProductDashboard from './components/Pages/ProductDashboard.';
// import ProductDetails from './components/Pages/ProductDetails';
// import LoginPage from './components/Pages/LoginPage';
// import { ProductProvider } from './components/Pages/ProductProvider'; 
// import { useProductState, useProductDispatch } from './components/Pages/ProductData';
// import { ProductContext } from './components/Pages/ProductContext'; 
// import './components/Pages/Akash.css';
// import './components/Pages/LoginPage.css';

// const useAuth = (setCurrentPage) => {
//     const [isLoggedIn, setIsLoggedIn] = useState(false);

//     const handleLoginSuccess = useCallback(() => {
//         setIsLoggedIn(true);
//         setCurrentPage('dashboard');
//     }, [setCurrentPage]);

//     const handleLogout = () => {
//         setIsLoggedIn(false);
//         setCurrentPage('dashboard');
//     };

//     return { isLoggedIn, handleLoginSuccess, handleLogout };
// };

// const AppContent = () => {
//     const products = useProductState(); 
//     const { addProduct, deleteProduct, editProduct } = useProductDispatch(); 

//     const [currentPage, setCurrentPage] = useState('dashboard');
//     const [selectedProductId, setSelectedProductId] = useState(null);

//     const { isLoggedIn, handleLoginSuccess, handleLogout  } = useAuth(setCurrentPage);

//     const totalStockValue = products.reduce((total, product) => 
//         total + (product.price * product.stock), 0
//     ).toFixed(2);

//     const lowStockCount = products.filter(product => product.stock < 10).length;

//     const handleAddProductAndNavigate = (newProductData) => {
//         const newProductId = Date.now();
//         addProduct({...newProductData, id: newProductId});

//         setSelectedProductId(newProductId);
//         setCurrentPage('details');
//     };

//     const downloadProductData = () => {
//         const jsonContent = JSON.stringify(products, null, 2);
//         const blob = new Blob([jsonContent], { type: 'application/json' });
//         const url = URL.createObjectURL(blob);
//         const a = document.createElement('a');

//         a.href = url;
//         a.download = 'inventory_products_data.json';
        
//         document.body.appendChild(a);
//         a.click();
        
//         document.body.removeChild(a);
//         URL.revokeObjectURL(url);

//         alert('Product data downloaded successfully as inventory_products_data.json');
//     };

//     const renderContent = () => {
//         if (currentPage === 'addProduct') {
//             return (
//                 <ProductForm addProduct={handleAddProductAndNavigate} />
//             );
//         }

//         if (currentPage === 'details') { 
//             return (
//                 <ProductDetails />
//             );
//         }

//         return (
//             <ProductDashboard
//                 products={products}
//                 deleteProduct={deleteProduct} 
//                 editProduct={editProduct}     
//                 totalStockValue={totalStockValue}
//                 lowStockCount={lowStockCount}
//                 downloadProductData={downloadProductData} 
//             />
//         );
//     };

//     if (!isLoggedIn) {
//         return (
//             <div className="App">
//                 <LoginPage onLoginSuccess={handleLoginSuccess} />
//             </div>
//         );
//     }

//     return (
//         <div className="dashboard-container">
//             <ProductContext.Provider value={{ selectedProductId, setSelectedProductId, setCurrentPage, products }}>
//                 <header className="app-header">
//                     <h1> Inventory Product Dashboard</h1>
//                     <button className="logout-btn" onClick={handleLogout}> Logout</button>
//                 </header>

//                 <main className="app-main">
//                     <aside className="sidebar">
//                         <h2 className="sidebar-title">Navigation</h2>
//                         <ul className="component-list">
//                             <li>
//                                 <button
//                                     className={`component-btn ${currentPage === 'dashboard' ? 'active-btn' : ''}`}
//                                     onClick={() => setCurrentPage('dashboard')}
//                                 >
//                                     Dashboard (Home)
//                                 </button>
//                             </li>
//                             <li>
//                                 <button
//                                     className={`component-btn ${currentPage === 'addProduct' ? 'active-btn' : ''}`}
//                                     onClick={() => setCurrentPage('addProduct')}
//                                 >
//                                     Add New Product 
//                                 </button>
//                             </li>
//                         </ul>
//                     </aside>

//                     <section className="content-area">
//                         <nav className="breadcrumb">
//                         </nav>

//                         {renderContent()}

//                     </section>
//                 </main>
//             </ProductContext.Provider>
//         </div>
//     );
// };
// const App = () => (
//     <ProductProvider>
//         <AppContent />
//     </ProductProvider>
// );

// export default App;
















// Context API ===>




// import "./components/myProject/main.css";
// import { Gparent } from "./components/myProject/Gparent";
// import { Homeone } from "./components/myProject/Homeone"
// import { Cart } from "./components/myProject/Cart"
// import { BrowserRouter ,Route , Routes } from "react-router-dom";
// import { CartProvider } from "./components/myProject/CartContext"; 

// function App(){
//     return (
//     <>
//     <CartProvider> 
//         <BrowserRouter>
//             <Gparent />
//             <div className="container">
//                 <Routes>
//                     <Route path="/" element={<Homeone />}/> 
//                     <Route path="/Cart" element={<Cart />}/>
//                 </Routes>
//             </div>
//         </BrowserRouter>
//     </CartProvider>
//     </>
// ) ; 
// }
// export default App;










// // src/App.jsx

// import React, { useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { addTodo, deleteTodo, toggleComplete } from '../../features/todos/todoSlice';

// function App() {
//   // Local state to manage the text input for new tasks
//   const [taskInput, setTaskInput] = useState(''); 
  
//   // Hook to send actions to the Redux store
//   const dispatch = useDispatch(); 
  
//   // Hook to retrieve the list of todos from the Redux store
//   const todos = useSelector((state) => state.todos.list); // Accesses the 'list' array in the 'todos' slice

//   // --- Handlers ---

//   const handleAddTodo = (e) => {
//     e.preventDefault();
//     if (taskInput.trim()) {
//       // Dispatch the addTodo action with the taskInput as the payload
//       dispatch(addTodo(taskInput)); 
//       setTaskInput(''); // Clear the input field after adding
//     }
//   };

//   const handleDelete = (id) => {
//     // Dispatch the deleteTodo action with the todo ID as the payload
//     dispatch(deleteTodo(id)); 
//   };

//   const handleToggle = (id) => {
//     // Dispatch the toggleComplete action with the todo ID as the payload
//     dispatch(toggleComplete(id)); 
//   };

//   return (
//     <div className="App" style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
//       <h1>📝 Redux Toolkit To-Do List</h1>
      
//       {/* --- Task Input Form --- */}
//       <form onSubmit={handleAddTodo} style={{ marginBottom: '20px' }}>
//         <input
//           type="text"
//           value={taskInput}
//           onChange={(e) => setTaskInput(e.target.value)}
//           placeholder="Add a new task..."
//           style={{ padding: '10px', marginRight: '10px', width: '70%' }}
//         />
//         <button type="submit" style={{ padding: '10px 15px' }}>
//           Add Task
//         </button>
//       </form>

//       <hr />

//       {/* --- To-Do List Display --- */}
//       <h2>Tasks ({todos.length})</h2>
//       <ul style={{ listStyleType: 'none', padding: 0 }}>
//         {todos.map((todo) => (
//           <li
//             key={todo.id}
//             style={{
//               padding: '10px 0',
//               borderBottom: '1px solid #eee',
//               display: 'flex',
//               justifyContent: 'space-between',
//               alignItems: 'center',
//               // Apply line-through style based on the 'completed' state from Redux
//               textDecoration: todo.completed ? 'line-through' : 'none', 
//               color: todo.completed ? '#aaa' : '#333'
//             }}
//           >
//             {/* Display the task text */}
//             <span style={{ flexGrow: 1 }}>{todo.text}</span>
            
//             {/* Toggle Button */}
//             <button 
//               onClick={() => handleToggle(todo.id)}
//               style={{ marginRight: '10px' }}
//             >
//               {todo.completed ? 'Undo' : 'Complete'}
//             </button>
            
//             {/* Delete Button */}
//             <button 
//               onClick={() => handleDelete(todo.id)}
//               style={{ background: 'red', color: 'white', border: 'none' }}
//             >
//               Delete
//             </button>
//           </li>
//         ))}
//       </ul>
      
//       {/* Display a message if the list is empty */}
//       {todos.length === 0 && <p>Hooray! No tasks to do.</p>}
//     </div>
//   );
// }

// export default App;











// Redux Toolkit===>



import "./MyComponents/main.css";
import { Gparent } from "./MyComponents/Gparent";
import { Homeone } from "./MyComponents/Homeone"
import { Cart } from "./MyComponents/Cart"
import { BrowserRouter ,Route , Routes } from "react-router-dom";
import { Provider } from 'react-redux';
import { store } from "./MyComponents/store"; 

function App(){
    return (
    <>
    <Provider store={store}> 
        <BrowserRouter>
            <Gparent />
            <div className="container">
                <Routes>
                    <Route path="/" element={<Homeone />}/> 
                    <Route path="/Cart" element={<Cart />}/>
                </Routes>
            </div>
        </BrowserRouter> 
    </Provider>
    </>
) ; 
}
export default App;
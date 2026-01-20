import React, { useState } from 'react';
function ToggleButton() {
  const [isToggledOn, setIsToggledOn] = useState(false);

  const handleClick = (e) => {
    console.log('Button clicked! Target:', e.target.tagName);
    
    setIsToggledOn(!isToggledOn); 
  };
  return (
    <div>
      <button onClick={handleClick}>
        {isToggledOn ? 'State: ON' : 'State: OFF'}
      </button>

      <p>The status is currently: {isToggledOn ? 'Active' : 'Inductive'}</p>
    </div>
  );
}
export default ToggleButton;


// conditional rendering method

// import React, { useState } from 'react';

// function App() {
//     const [isAuthenticated, setIsAuthenticated] = useState(false);

//     return (
//         <div>
//             {isAuthenticated ? (
//                 <h1>User Profile</h1>
//             ) : (
//                 <button onClick={() => 
//                     setIsAuthenticated(true)}>Log In</button>
//             )}
//         </div>
//     );
// }

// export default App;
import React from 'react';

function Reset({ onResetClick }) {
  return (
    <div>
      <h2>Reset </h2>
      <p>The Value Is Restart</p>
      <button onClick={onResetClick}>Reset Count 0  </button>
    </div>
  );
}

export default Reset;









// import React from 'react';
// function Reset({ count, resetCount}) {
//     return (
//         <div>
//             <h2>Reset</h2>
//             <button onClick={resetCount}>Reset</button>
//         </div>
//     )
    
// }


// import React from 'react';

// function Reset({ count, resetCount }) {
//     return (
//         <div>
//             <h2>Reset </h2>
//             {/* When the button is clicked, it calls the 'resetCount' function passed down from the parent */}
//             <button onClick={resetCount     }>Reset</button>
//         </div>
//     );
// }

// export default Reset;



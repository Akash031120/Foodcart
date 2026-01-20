//  import React, { useState } from 'react';

//     function MyFor() {
//       const [inputs, setInputs] = useState({
//         firstName: '',
//         lastName: '',
//         email: '',
//       });
//     }
//     const handleChange = (e) => {
//       const { name, value } = e.target;
//       setInputs((prevInputs) => ({
//         ...prevInputs, // Spread existing values to maintain other fields
//         [name]: value, // Dynamically update the specific field
//       }));
//     }; 


//       return (
//         <div>
//       <form>
        
//         <label>
//           First Name:
//           <input
//             type="text"
//             name="firstName"
//             value={inputs.firstName}
//             onChange={handleChange}
//           />
//         </label>
//         <label>
//           Last Name:
//           <input
//             type="text"
//             name="lastName"
//             value={inputs.lastName}
//             onChange={handleChange}
//           />
//         </label>
//         <label>
//           Email:
//           <input
//             type="email"
//             name="email"
//             value={inputs.email}
//             onChange={handleChange}
//           />
//         </label>
//         {/* ... other inputs */}
//       </form>

//       </div>
//     );
    
//     export default MyFor
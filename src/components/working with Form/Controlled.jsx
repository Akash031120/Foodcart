// import React, { useState } from 'react';

// function ControlledForm() {
//   // 1. State: React holds the current value of the input
//   const [name, setName] = useState('');

//   // 2. Event Handler: Updates the state on every keystroke
//   const handleChange = (event) => {
//     setName(event.target.value);
//   };

//   const handleSubmit = (event) => {
//     event.preventDefault( );
//     alert('A name was submitted : ' + name);
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <label>
//         Name (Controlled):
//         {/* 3. Value Prop: Input value is tied directly to the React state */}
//         <input type="text" placeholder="Enter the Name..." value={name} onChange={handleChange} />
//       </label>
   
//       <button type="submit">Submit</button>
//     </form>
//   );
// }
// export default ControlledForm





import React, { useState } from 'react';

function ControlledForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    
    setFormData(prevFormData => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault(); 
    
    console.log('Form Submitted with Data:', formData);
    
    alert(`Submitting Email: ${formData.email} and Password: ${formData.password}`);
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h2>Controlled Login Form</h2>

      <div className="input-group">
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email" 
          placeholder="Enter your email"
          value={formData.email} 
          onChange={handleChange} 
          required
        />
      </div>

      <div className="input-group">
        <label htmlFor="password">Password :</label>
        <input
          type="password"
          id="password"
          name="password" 
          placeholder="Enter your password"
          value={formData.password} 
          onChange={handleChange} 
          required
        />
      </div>

      <button type="submit">Log In</button>
      
      <p className="debug">Current State: {JSON.stringify(formData)}</p>
    </form>
  );
}

export default ControlledForm;





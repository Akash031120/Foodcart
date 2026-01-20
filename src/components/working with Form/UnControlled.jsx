
// import React, { useState } from 'react'

// class UncontrolledInput extends React.Component {
//       constructor(props) {
//         super(props);
//         this.inputRef = React.createRef();
//       }

//       handleSubmit = (event) => {
//         event.preventDefault();
//         alert('Input value: ' + this.inputRef.current.value);
//       };

//       render() {
//         return (
//           <form onSubmit={this.handleSubmit}>
//             <input type="text" ref={this.inputRef} />
//             <button type="submit">Submit</button>
//           </form>
//         );
//       }
//     }

//     export default UncontrolledInput 






import React, { useRef } from 'react';

function UncontrolledLoginForm() {
  const usernameInputRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const submittedUsername = usernameInputRef.current.value;

    console.log('Uncontrolled Form Submitted! Username:', submittedUsername);
    alert(`Submitted Username: ${submittedUsername}`); // Corrected template literal syntax

    // You are manually managing the DOM state here
    usernameInputRef.current.value = ''; 
  };
  return (
    <form onSubmit={handleSubmit} className="uncontrolled-form">
      <h3>Uncontrolled Component</h3>
      
      <label htmlFor="username">Username:</label>
      <input
        type="text"
        id="username"
        ref={usernameInputRef}
        placeholder="Type a value"
      />
<br/>
<br/>
      <button type="submit">Submit</button>
    </form>
  );
}

export default UncontrolledLoginForm;













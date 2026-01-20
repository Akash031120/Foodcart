// import React, { createContext, useContext, useState } from "react";

// const ThemeContext = createContext();

// function App() {
//     const [theme, setTheme] = useState("light");

//     const toggleTheme = () => {
//         setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
//     };

//     return (
//         <ThemeContext.Provider value={theme}>
//             <div>
//                 <h1>Current Theme: {theme}</h1>
//                 <button onClick={toggleTheme}>Toggle Theme</button>
//                 <ThemeDisplay />
//             </div>
//         </ThemeContext.Provider>
//     );
// }

// function ThemeDisplay() {
//     const theme = useContext(ThemeContext);

//     return <h1>Theme from Context : {theme}</h1>;
// }

// export default App;





import React, { useState } from 'react';

function MyForm() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
    }
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      console.log('Form submitted successfully:', formData);
      // Proceed with API call or other actions
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="username">Username:</label>
        <input
          type="text"
          id="username"
          name="username"
          value={formData.username}
          onChange={handleChange}
        />
        {errors.username && <p style={{ color: 'red' }}>{errors.username}</p>}
      </div>
      {/* ... other input fields for email and password ... */}
      <button type="submit">Submit</button>
    </form>
  );
}
export default MyForm;
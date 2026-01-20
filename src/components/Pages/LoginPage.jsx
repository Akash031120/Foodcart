

import React, { useState } from 'react';
import './LoginPage.css'; 

const LoginPage = ({ onLoginSuccess }) => { 
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const handleLogin = (e) => {
        e.preventDefault(); 

        setError('');
        setSuccessMessage('');

        if (!username || !password) {
            setError('Username and Password are required.');
            return;
        }

        if (username === 'user' && password === 'Akash') {
            setSuccessMessage(`Welcome back! Moving to Dashboard in 1.5s...`);
            setTimeout(() => {
                onLoginSuccess(); 
            }, 1500); 

        } else {
            setError('Invalid username or password. Please try again.');
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h2 className="login-title">User Login</h2>
                <form onSubmit={handleLogin} className="login-form">
                    
                    <div className="input-group">
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter username "
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password "
                            required
                        />
                    </div>
                    
                    {error && <p className="error-message">{error}</p>}
                    {successMessage && <p className="success-message">{successMessage}</p>}

                    <button type="submit" className="login-btn" disabled={successMessage}>
                        {successMessage ? 'Logging In...' : 'Login'}
                    </button>
                    
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
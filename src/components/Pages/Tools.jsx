// File: Home.js

import React from 'react';
import './Home.css'; // Create this file for styling

const Home = () => {
  // You can conditionally display the user's name if it's passed as a prop
  const userName = 'Admin'; // Placeholder

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>Welcome Back, {userName}!</h1>
        <p className="subtitle">Your Inventory Dashboard Awaits.</p>
      </header>

      <section className="dashboard-summary">
        <h2>Quick Actions</h2>
        <div className="action-cards">
          <div className="card add-product">
            <h3>Add New Product</h3>
            <p>Quickly list a new item in your stock.</p>
          </div>
          <div className="card view-reports">
            <h3>View Reports</h3>
            <p>Analyze sales and stock trends.</p>
          </div>
          <div className="card low-stock">
            <h3>Low Stock Alerts</h3>
            <p>Check items needing reorder.</p>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        <p>&copy; 2025 Inventory Management System</p>
      </footer>
    </div>
  );
};

export default Home;
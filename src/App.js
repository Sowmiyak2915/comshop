import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">COMSHOP</div>

        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/login">Login</a></li>
          <li><a href="/register">Register</a></li>
        </ul>
      </nav>

      {/* Main Content */}
      <div className="content">
        <h1>COMSHOP</h1>
        <p>Your Beauty & Cosmetic Store</p>

        <div className="login-box">
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Enter Email"
          />

          <input
            type="password"
            placeholder="Enter Password"
          />

          <button>Login</button>
        </div>
      </div>
    </div>
  );
}

export default App;
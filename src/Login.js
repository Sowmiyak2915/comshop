import React, { useState } from 'react';
import axios from 'axios';
import './login.css';

function Login() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post("http://localhost:5000/login", {
      email,
      password
    })
    .then(result => {
      alert(result.data);
    })
    .catch(err => console.log(err));
  }

  return (
    <div className="login-container">

      <form onSubmit={handleSubmit} className="login-form">

        <h2>Cosmetic Store Login</h2>

        <input
          type="email"
          placeholder="Email"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button type="submit">Login</button>

      </form>

    </div>
  );
}

export default Login;
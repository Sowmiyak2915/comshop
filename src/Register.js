import { Link } from "react-router-dom";
import React, { useState } from 'react';
import axios from 'axios';
import './reg.css';

function Register() {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    axios.post("http://localhost:5000/register", {
      name,
      email,
      password
    })
    .then(() => {
      alert("Registered Successfully");
    })
    .catch(err => console.log(err));
  }

  return (
    <div className="register-container">

      <form onSubmit={handleSubmit} className="register-form">

        <h2>Register</h2>

        <input
          type="text"
          placeholder="Name"
          onChange={(e)=>setName(e.target.value)}
        />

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

        <button type="submit">Register</button>
<p>
  Already have an account?
  <Link to="/"> Login Here</Link>
</p>
      </form>

    </div>
  );
}

export default Register;
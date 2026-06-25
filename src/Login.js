import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const navigate = useNavigate();

axios.post("http://localhost:5000/login", {
  email,
  password,
})
.then((result) => {
  if (result.data.status === "success") {
    navigate("/home");
  } else {
    alert(result.data.message);
  }
});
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

  <p>
    Don't have an account?
    <a href="/register"> Register Here</a>
  </p>

</form>
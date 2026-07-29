import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3000/api/login",
        {
          email: email,
          password: password
        }
      );
      localStorage.setItem("token", response.data.token);

      setMsg("Login successful ✅");

      navigate("/get");

    } catch (err) {
      console.log(err);
      setMsg("Invalid credentials ❌");
    }
  };

  return (
    <div style={{ marginTop: "100px", textAlign: "center" }}>
      <h2>Login</h2>

      <form onSubmit={handleLogin} style={{ width: "300px", margin: "auto" }}>
        
        <input
          type="email"
          placeholder="Enter Email"
          className="form-control mb-3"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="form-control mb-3"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="btn btn-primary w-100">
          Login
        </button>

      </form>
      <p style={{ marginTop: "15px" }}>{msg}</p>
    </div>
  );
}

export default Login;
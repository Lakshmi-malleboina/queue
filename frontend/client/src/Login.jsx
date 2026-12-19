import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(
      localStorage.getItem("smartqUser") || "null"
    );

    if (!savedUser) {
      setMessage("Please register first!");
      return;
    }

    if (
      email === savedUser.email &&
      password === savedUser.password
    ) {
      navigate("/", {
        state: {
          userName: savedUser.name,
          welcomeMessage: "You have successfully logged in!"
        }
      });
    } else {
      setMessage("Invalid Email or Password!");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          {location.state?.message && (
            <p>{location.state.message}</p>
          )}

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter Your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

          {message && <p>{message}</p>}
        </form>
      </div>
    </div>
  );
}

export default Login;
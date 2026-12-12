import { useState } from "react";

import { useDispatch } from "react-redux";

import { login } from "../features/auth/authSlice";

import { useNavigate } from "react-router-dom";

export default function Login() {

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  function handleLogin(e) {

    e.preventDefault();

    if (!name.trim() || !email.includes("@") || password.length < 4) {
      setError("Enter valid details. Password must have at least 4 characters.");
      return;
    }

    dispatch(login({
      name,
      email
    }));

    navigate("/checkout");
  }

  return (

    <div className="login-container">

      <form onSubmit={handleLogin}>

        <h1>Welcome Back</h1>

        <p>Sign in to your IceCart account</p>

        <input
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">
          Login
        </button>

      </form>

    </div>
  );
}
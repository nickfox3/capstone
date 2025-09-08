// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom"; // ⬅ add useLocation
import "../assets/Login.css";

import { useAuth } from "../AuthContext";
import { login } from "../api/Users";

export default function Login() {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();                      

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [msg, setMsg] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg("");
    setIsError(false);

    if (!email.trim() || !password) {
      setIsError(true);
      setMsg("Email and password are required.");
      return;
    }

    try {
      setLoading(true);
      const data = await login({ username: email.trim(), password });
      const user = data.user ?? data;
      setUser(user);

      // ⬇️ compute the redirect target (from RequireAuth)
      const from = location.state?.from?.pathname || "/"; 
      navigate(from, { replace: true });                // ⬅ replace navigate("/")
    } catch (err) {
      setIsError(true);
      setMsg(err.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-container">
      <h1>Login to Your Account</h1>

      <form onSubmit={handleSubmit} className="login-form">
        <label>
          Email:
          <input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            required
          />
        </label>

        <label>
          Password:
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Login"}
        </button>

        {msg && (
          <p style={{ color: isError ? "red" : "green", marginTop: 10 }}>{msg}</p>
        )}
      </form>

      <p className="signup-link">
        Don’t have an account? <Link to="/signup">Sign up here</Link>
      </p>
    </div>
  );
}

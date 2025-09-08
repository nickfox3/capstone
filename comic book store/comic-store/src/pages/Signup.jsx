import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../assets/Signup.css";

import { useAuth } from "../AuthContext";
import { register } from "../api/Users";

export default function Signup() {
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [msg, setMsg] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg("");
    setIsError(false);

    if (password !== confirmPassword) {
      setIsError(true);
      setMsg("Passwords do not match.");
      return;
    }
    if (!email.trim()) {
      setIsError(true);
      setMsg("Email is required.");
      return;
    }

    try {
      setLoading(true);
      // Backend expects { username, password }, we use email as username.
      const user = await register({ username: email.trim(), password });
      setUser(user);     // persists in context + localStorage
      navigate("/");     // go to home (change if you prefer)
    } catch (err) {
      setIsError(true);
      setMsg(err.message || "Sign up failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="signup-container">
      <h1>Create a New Account</h1>

      <form onSubmit={handleSubmit} className="signup-form">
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
            placeholder="Create password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            required
          />
        </label>

        <label>
          Confirm Password:
          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
            required
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Sign Up"}
        </button>

        {msg && (
          <p style={{ color: isError ? "red" : "green", marginTop: 10 }}>{msg}</p>
        )}
      </form>

      <p className="login-link">
        Already have an account? <Link to="/login">Log in here</Link>
      </p>
    </div>
  );
}

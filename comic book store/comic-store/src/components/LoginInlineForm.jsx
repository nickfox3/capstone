import React, { useState } from "react";
import "../assets/LoginInlineForm.css"; // optional styling

function LoginInlineForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsError(false);
    setMessage("");

    try {
      const res = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
        credentials: "include", // include cookies/session if needed
      });

      const text = await res.text();
      setMessage(text);
      setIsError(!res.ok);

      if (res.ok) {
        setUsername("");
        setPassword("");
        // Optionally redirect or update UI
      }
    } catch (err) {
      setMessage("Login failed.");
      setIsError(true);
    }
  };

  return (
    <form className="login-inline-form" onSubmit={handleLogin}>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit">Login</button>
      {message && (
        <p style={{ color: isError ? "red" : "green", marginTop: "8px" }}>
          {message}
        </p>
      )}
    </form>
  );
}

export default LoginInlineForm;

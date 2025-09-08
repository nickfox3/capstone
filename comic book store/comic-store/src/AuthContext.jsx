// src/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cv_user")) ?? null; }
    catch { return null; }
  });

  useEffect(() => {
    if (user) localStorage.setItem("cv_user", JSON.stringify(user));
    else localStorage.removeItem("cv_user");
  }, [user]);

  const logout = () => setUser(null);

  return (
    <AuthCtx.Provider value={{ user, setUser, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}

export function useAuth() {
  return useContext(AuthCtx);
}

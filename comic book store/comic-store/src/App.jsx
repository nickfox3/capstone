// src/App.jsx
import { BrowserRouter as Router } from "react-router-dom";
import { AuthProvider } from "./AuthContext";
import NavBar from "./components/NavBar/NavBar";
import AppRoutes from "./routes/routes";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <NavBar />
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

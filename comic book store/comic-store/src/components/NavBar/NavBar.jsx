import { Link } from "react-router-dom";
import { useAuth } from "../../AuthContext";
import "./NavBar.css";

export default function NavBar() {
  const { user, setUser } = useAuth(); // logout may not exist in your context yet

  const handleLogout = () => {
    // If you add a backend logout endpoint later, call it here with credentials: "include"
    // fetch("http://localhost:8080/api/users/logout", { method: "POST", credentials: "include" }).catch(() => {});
    setUser(null);
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">🦸 ComicVerse</Link>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/shop">Shop</Link></li>
        <li><Link to="/cart">Cart</Link></li>
        <li><Link to="/checkout">Checkout</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>

        {user?.role === "ADMIN" && <li><Link to="/admin">Admin</Link></li>}

        {!user ? (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup">Signup</Link></li>
          </>
        ) : (
          <>
            <li className="navbar-greeting">Hi, {user.username}!</li>
            <li>
              <button onClick={handleLogout} className="navbar-logout">
                Logout
              </button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../assets/Home.css";
import LoginInlineForm from "../components/LoginInlineForm";
import { useAuth } from "../AuthContext";
import { login, register } from "../api/Users";
import { addToCart } from "../cart";

const API = "http://localhost:8080/api";

export default function Home() {
  const navigate = useNavigate();
  const { user, setUser, logout } = useAuth();

  const [arrivals, setArrivals] = useState([]);          // weekly/new arrivals
  const [featuredComics, setFeaturedComics] = useState([]);
  const [rareComics, setRareComics] = useState([]);
  const [rareLoading, setRareLoading] = useState(true);
  const [rareError, setRareError] = useState(null);

  // Weekly Releases (from /new_arrivals)
  useEffect(() => {
    fetch(`${API}/comics/new_arrivals`)
      .then((res) => res.json())
      .then(setArrivals)
      .catch((err) => console.error("Error fetching weekly/new arrivals:", err));
  }, []);

  // Featured Comics
  useEffect(() => {
    fetch(`${API}/comics/featured`)
      .then((res) => res.json())
      .then(setFeaturedComics)
      .catch((err) => console.error("Error fetching featured comics:", err));
  }, []);

  // Rare Comics
  useEffect(() => {
    setRareLoading(true);
    fetch(`${API}/rare-comics`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(setRareComics)
      .catch((err) => setRareError(err.message))
      .finally(() => setRareLoading(false));
  }, []);

  // Auth helpers
  const handleLogin = async (creds) => {
    const u = await login(creds);
    setUser(u);
    return u;
  };
  const handleRegister = async (creds) => {
    const u = await register(creds);
    setUser(u);
    return u;
  };

  // Add to cart and redirect
  const addAndGo = (item) => {
    addToCart({
      id: item.id,
      title: item.title,
      price: item.price,
      imageUrl: item.imageUrl,
      quantity: 1,
    });
    navigate("/cart");
  };

  return (
    <div className="home-container">
      {/* Navbar stays wherever you render it globally; Home doesn't touch it. */}

      {/* Login / User greeting */}
      {!user ? (
        <LoginInlineForm onLogin={handleLogin} onRegister={handleRegister} />
      ) : (
        <div className="user-greeting">
          Hi, {user.username}!{" "}
          <button onClick={logout} className="btn-ghost">Logout</button>
        </div>
      )}

      {/* Hero Banner (kept intact) */}
      <section className="hero-banner">
        <h1>Welcome to ComicVerse</h1>
        <p>Shop rare and classic comics!</p>
        <Link to="/shop" className="cta-button">Shop Now</Link>
      </section>

      {/* Weekly Releases (uses /api/comics/new_arrivals) */}
      <section className="weekly-releases">
        <h2>Weekly Releases</h2>
        <div className="scroll-row">
          {arrivals.length > 0 ? (
            arrivals.map((c) => (
              <div key={c.id} className="comic-chip">
                <Link to={`/comic/${c.id}`}>
                  <img src={c.imageUrl} alt={c.title} />
                  <div className="chip-title">{c.title}</div>
                </Link>
                <button
                  className="mini-add"
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); addAndGo(c); }}
                >
                  + Cart
                </button>
              </div>
            ))
          ) : (
            <div className="empty-note">No weekly releases found.</div>
          )}
        </div>
      </section>

      {/* Featured Comics */}
      <section className="featured-section">
        <h2>Featured Comics</h2>
        <div className="scroll-row">
          {featuredComics.length > 0 ? (
            featuredComics.map((c) => (
              <div key={c.id} className="comic-chip">
                <Link to={`/comic/${c.id}`}>
                  <img src={c.imageUrl} alt={c.title} />
                  <div className="chip-title">{c.title}</div>
                </Link>
                <button
                  className="mini-add"
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); addAndGo(c); }}
                >
                  + Cart
                </button>
              </div>
            ))
          ) : (
            <div className="empty-note">No featured comics available.</div>
          )}
        </div>
      </section>

      {/* Rare Comics */}
      <section className="rare-comics">
        <h2>Rare Comics</h2>
        {rareLoading && <div className="empty-note">Loading rare comics…</div>}
        {rareError && <div className="empty-note">Error: {rareError}</div>}
        {!rareLoading && !rareError && (
          rareComics.length > 0 ? (
            <div className="scroll-row">
              {rareComics.map((rc) => (
                <div key={rc.id} className="comic-card">
                  <Link to={`/rare/${rc.id}`}>
                    <img src={rc.imageUrl} alt={rc.title} />
                    <div className="card-title">{rc.title}</div>
                    <div className="card-sub">
                      {rc.publisher} • {rc.genre} • {rc.issueYear}
                    </div>
                    <div className="card-price">
                      ${Number(rc.price).toLocaleString()}
                    </div>
                    {rc.rarityLevel && <div className="badge">{rc.rarityLevel}</div>}
                  </Link>
                  <button
                    className="mini-add"
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); addAndGo(rc); }}
                  >
                    + Cart
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-note">No rare comics found.</div>
          )
        )}
      </section>

      {/* Promotions / Events */}
      <section className="promotions">
        <h2>Upcoming Events</h2>
        <p>Don't miss our midnight comic drop this weekend!</p>
      </section>

      {/* Footer Links */}
      <footer className="quick-links">
        <h3>Explore</h3>
        <ul>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/shop">Shop</Link></li>
          <li><Link to="/cart">Cart</Link></li>
          <li><Link to="/checkout">Checkout</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/signup">Signup</Link></li>
        </ul>
      </footer>
    </div>
  );
}

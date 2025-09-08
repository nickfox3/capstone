// src/pages/RareComicDetail.jsx
import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import "../assets/Detail.css";
import { addToCart } from "../cart";

const API = "http://localhost:8080/api";

export default function RareComicDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [comic, setComic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    setLoading(true);
    fetch(`${API}/rare-comics/${id}`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(setComic)
      .catch((e) => setErr(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    if (!comic) return;
    addToCart({
      id: comic.id,
      title: comic.title,
      price: comic.price,
      imageUrl: comic.imageUrl,
      quantity: 1,
    });
    navigate("/cart");
  };

  if (loading) return <div className="detail-page"><div className="detail-shell">Loading…</div></div>;
  if (err)      return <div className="detail-page"><div className="detail-shell">Error: {err}</div></div>;
  if (!comic)   return <div className="detail-page"><div className="detail-shell">Not found.</div></div>;

  return (
    <div className="detail-page">
      <div className="detail-shell">
        <div className="detail-header">
          <Link to="/shop" className="detail-back">← Back to shop</Link>
        </div>

        <div className="detail-card">
          <div className="detail-grid">
            <div className="detail-coverWrap">
              <img
                className="detail-cover"
                src={comic.imageUrl}
                alt={comic.title}
              />
            </div>

            <div className="detail-info">
              <h1 className="detail-title">{comic.title}</h1>

              <div className="detail-meta">
                <div className="meta-row">
                  <span className="meta-label">Publisher:</span>
                  <span className="meta-value">{comic.publisher || "—"}</span>
                </div>
                <div className="meta-row">
                  <span className="meta-label">Genre:</span>
                  <span className="meta-value">{comic.genre || "—"}</span>
                </div>
                <div className="meta-row">
                  <span className="meta-label">Rarity:</span>
                  <span className="meta-value">{comic.rarityLevel || "—"}</span>
                </div>
                <div className="meta-row">
                  <span className="meta-label">Issue Year:</span>
                  <span className="meta-value">{comic.issueYear || "—"}</span>
                </div>
                <div className="meta-row">
                  <span className="meta-label">Price:</span>
                  <span className="meta-value">
                    ${Number(comic.price || 0).toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="detail-descBlock">
                <div className="meta-label">Description:</div>
                <p className="detail-desc">{comic.description || "—"}</p>
              </div>

              <button className="btn-cart" onClick={handleAddToCart}>
                Add to Cart
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// src/pages/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import { getComics, createComic, updateComicPrice, deleteComic } from "../api/comics";
import "../assets/admin-dashboard.css"; 

export default function AdminDashboard() {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({
    title: "",
    genre: "",
    price: "",
    imageUrl: "",
    description: "",
    rating: "",
    isNew: false,
    isFeatured: false,
    newArrivals: false,
    publisherId: ""
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await getComics();
        setRows(data || []);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    const payload = {
      title: form.title.trim(),
      genre: form.genre.trim(),
      description: form.description?.trim() || "",
      imageUrl: form.imageUrl.trim(),
      price: Number(form.price) || 0,
      rating: Number(form.rating) || 0,
      isNew: !!form.isNew,
      isFeatured: !!form.isFeatured,
      newArrivals: !!form.newArrivals,
      publisherId: form.publisherId ? Number(form.publisherId) : null
    };
    await createComic(payload);
    const refreshed = await getComics();
    setRows(refreshed || []);
    setForm({
      title: "", genre: "", price: "", imageUrl: "", description: "",
      rating: "", isNew: false, isFeatured: false, newArrivals: false, publisherId: ""
    });
  }

  async function handlePrice(id, currentPrice) {
    const p = window.prompt("New price:", String(currentPrice ?? 0));
    if (p === null) return;
    const next = Number(p);
    if (Number.isNaN(next)) return;
    await updateComicPrice(id, next);
    setRows(prev => prev.map(r => (r.id === id ? { ...r, price: next } : r)));
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this comic?")) return;
    await deleteComic(id);
    setRows(prev => prev.filter(r => r.id !== id));
  }

  if (loading) return <div className="admin-dashboard"><div className="panel">Loading…</div></div>;

  return (
    <div className="admin-dashboard">
      <h1 className="headline">ADMIN — COMICS</h1>

      <section className="panel">
        <h3>Create Comic</h3>
        <form className="stack" onSubmit={handleCreate}>
          <div className="form-grid">
            <div>
              <label>Title</label>
              <input className="input" placeholder="Title" value={form.title}
                     onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required />
            </div>
            <div>
              <label>Genre</label>
              <input className="input" placeholder="e.g. Action" value={form.genre}
                     onChange={e => setForm(f => ({ ...f, genre: e.target.value }))} />
            </div>
            <div>
              <label>Price</label>
              <input className="input" type="number" step="0.01" placeholder="0.00" value={form.price}
                     onChange={e => setForm(f => ({ ...f, price: e.target.value }))} />
            </div>
            <div>
              <label>Rating</label>
              <input className="input" type="number" step="0.1" min="0" max="5" placeholder="0–5" value={form.rating}
                     onChange={e => setForm(f => ({ ...f, rating: e.target.value }))} />
            </div>
            <div>
              <label>Image URL</label>
              <input className="input" placeholder="https://…" value={form.imageUrl}
                     onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))} />
            </div>
            <div>
              <label>Publisher ID</label>
              <input className="input" placeholder="1=Marvel, 2=DC, 3=Image, 4=Hellboy" value={form.publisherId}
                     onChange={e => setForm(f => ({ ...f, publisherId: e.target.value }))} />
            </div>
          </div>

          <div className="stack">
            <div>
              <label>Description</label>
              <textarea className="input" placeholder="Short description" value={form.description}
                        onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
            </div>

            <div className="form-grid">
              <label><input type="checkbox" checked={form.isNew}
                            onChange={e => setForm(f => ({ ...f, isNew: e.target.checked }))} /> New</label>
              <label><input type="checkbox" checked={form.isFeatured}
                            onChange={e => setForm(f => ({ ...f, isFeatured: e.target.checked }))} /> Featured</label>
              <label><input type="checkbox" checked={form.newArrivals}
                            onChange={e => setForm(f => ({ ...f, newArrivals: e.target.checked }))} /> New Arrivals</label>
            </div>

            <button className="btn btn-primary" type="submit">Create Comic</button>
          </div>
        </form>
      </section>

      <section className="panel">
        <h3>Manage Comics</h3>
        <div>
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Genre</th>
                <th style={{ textAlign: "right" }}>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.id}>
                  <td>{r.title}</td>
                  <td>{r.genre}</td>
                  <td style={{ textAlign: "right" }}>${Number(r.price || 0).toFixed(2)}</td>
                  <td>
                    <div className="actions">
                      <button className="btn btn-secondary" onClick={() => handlePrice(r.id, r.price)}>Edit Price</button>
                      <button className="btn btn-danger" onClick={() => handleDelete(r.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan="4">No comics found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

// src/pages/AdminComics.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../AuthContext";
import { getComics, createComic, updateComic, deleteComic } from "../api/comics";
import "../assets/admin-comics.css";

const PUBLISHERS = [
  { id: 1, name: "Marvel" },
  { id: 2, name: "DC" },
  { id: 3, name: "Image Comics" },
  { id: 4, name: "Hellboy Comics" },
];

const emptyForm = {
  title: "",
  description: "",
  genre: "",
  rating: "",
  price: "",
  imageUrl: "",
  isNew: false,
  isFeatured: false,
  newArrivals: false,
  publisherId: 1,
};

function publisherNameById(id) {
  const m = PUBLISHERS.find(p => p.id === Number(id));
  return m ? m.name : id ?? "";
}

export default function AdminComics() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true, state: { from: location } });
      return;
    }
    if (user.role !== "ADMIN") navigate("/", { replace: true });
  }, [user, navigate, location]);

  useEffect(() => {
    (async () => {
      try {
        const data = await getComics();
        setItems(data || []);
      } catch (e) {
        setMsg(String(e.message || e));
      }
    })();
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    try {
      const payload = {
        title: form.title.trim(),
        description: form.description?.trim() || "",
        genre: form.genre.trim(),
        rating: Number(form.rating) || 0,
        price: Number(form.price) || 0,
        imageUrl: form.imageUrl.trim(),
        isNew: !!form.isNew,
        isFeatured: !!form.isFeatured,
        newArrivals: !!form.newArrivals,
        publisherId: Number(form.publisherId),
      };

      await createComic(payload);
      const refreshed = await getComics();
      setItems(refreshed || []);
      setForm(emptyForm);
      setMsg("Comic created.");
    } catch (e) {
      setMsg(`Create failed: ${String(e.message || e)}`);
    } finally {
      setBusy(false);
    }
  }

  async function savePrice(row) {
    setBusy(true);
    setMsg("");
    try {
      const payload = { ...row, price: Number(row.price) || 0 };
      await updateComic(row.id, payload);
      const refreshed = await getComics();
      setItems(refreshed || []);
      setEditingId(null);
      setMsg("Price updated.");
    } catch (e) {
      setMsg(`Update failed: ${String(e.message || e)}`);
    } finally {
      setBusy(false);
    }
  }

  async function remove(id) {
    if (!window.confirm("Delete this comic?")) return;
    setBusy(true);
    setMsg("");
    try {
      await deleteComic(id);
      setItems(items.filter(c => c.id !== id));
      setMsg("Deleted.");
    } catch (e) {
      setMsg(`Delete failed: ${String(e.message || e)}`);
    } finally {
      setBusy(false);
    }
  }

  const descLen = form.description.length;
  const DESC_MAX = 500;

  return (
    <div className="admin-comics">
      <h1 className="headline">ADMIN — COMICS</h1>

      {msg && <div className="panel speech">{msg}</div>}

      <section className="panel comic-form" style={{ maxWidth: 760 }}>
        <h2 style={{ margin: 0, fontFamily: "Bangers, Comic Neue, Impact, sans-serif" }}>
          Create Comic
        </h2>

        <form onSubmit={handleCreate}>
          <div className="row">
            <div>
              <label>Title</label>
              <input
                className="input"
                placeholder="Title"
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                required
              />
            </div>
            <div>
              <label>Genre</label>
              <input
                className="input"
                placeholder="e.g. Action"
                value={form.genre}
                onChange={e => setForm({ ...form, genre: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Description</span>
              <small className="muted">{descLen}/{DESC_MAX}</small>
            </label>
            <textarea
              className="input"
              rows={4}
              maxLength={DESC_MAX}
              placeholder="Short description"
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              required
            />
          </div>

          <div className="row">
            <div>
              <label>Rating</label>
              <input
                className="input"
                type="number"
                step="0.1"
                min="0"
                max="5"
                placeholder="0–5"
                value={form.rating}
                onChange={e => setForm({ ...form, rating: e.target.value })}
              />
            </div>
            <div>
              <label>Price</label>
              <input
                className="input"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={form.price}
                onChange={e => setForm({ ...form, price: e.target.value })}
              />
            </div>
          </div>

          <div className="row">
            <div>
              <label>Image URL</label>
              <input
                className="input"
                placeholder="https://…"
                value={form.imageUrl}
                onChange={e => setForm({ ...form, imageUrl: e.target.value })}
              />
            </div>
            <div>
              <label>Publisher</label>
              <select
                className="input"
                value={form.publisherId}
                onChange={e => setForm({ ...form, publisherId: Number(e.target.value) })}
                required
              >
                {PUBLISHERS.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="row">
            <label>
              <input
                type="checkbox"
                checked={form.isNew}
                onChange={e => setForm({ ...form, isNew: e.target.checked })}
              />{" "}
              New
            </label>
            <label>
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={e => setForm({ ...form, isFeatured: e.target.checked })}
              />{" "}
              Featured
            </label>
            <label>
              <input
                type="checkbox"
                checked={form.newArrivals}
                onChange={e => setForm({ ...form, newArrivals: e.target.checked })}
              />{" "}
              New Arrivals
            </label>
          </div>

          <div className="actions">
            <button className="btn btn-primary" disabled={busy}>
              Create Comic
            </button>
          </div>
        </form>
      </section>

      <section className="panel">
        <h2 style={{ marginTop: 0, fontFamily: "Bangers, Comic Neue, Impact, sans-serif" }}>
          All Comics
        </h2>
        <div style={{ overflowX: "auto" }}>
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Genre</th>
                <th>Price</th>
                <th>Flags</th>
                <th>Publisher</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map(row => (
                <tr key={row.id}>
                  <td>{row.id}</td>
                  <td>{row.title}</td>
                  <td>{row.genre}</td>
                  <td>
                    {editingId === row.id ? (
                      <input
                        className="input"
                        type="number"
                        step="0.01"
                        value={row.price ?? ""}
                        onChange={e => {
                          const val = e.target.value;
                          setItems(items.map(c => (c.id === row.id ? { ...c, price: val } : c)));
                        }}
                        style={{ width: 120 }}
                      />
                    ) : (
                      `$${Number(row.price).toFixed(2)}`
                    )}
                  </td>
                  <td>
                    {row.isNew ? "New " : ""}
                    {row.isFeatured ? "Featured " : ""}
                    {row.newArrivals ? "Arrivals" : ""}
                  </td>
                  <td>{publisherNameById(row.publisherId)}</td>
                  <td>
                    {editingId === row.id ? (
                      <>
                        <button className="btn btn-success" disabled={busy} onClick={() => savePrice(row)}>
                          Save
                        </button>{" "}
                        <button className="btn btn-secondary" disabled={busy} onClick={() => setEditingId(null)}>
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button className="btn btn-secondary" onClick={() => setEditingId(row.id)}>
                          Edit Price
                        </button>{" "}
                        <button className="btn btn-danger" disabled={busy} onClick={() => remove(row.id)}>
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ padding: 16, textAlign: "center" }}>
                    No comics found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

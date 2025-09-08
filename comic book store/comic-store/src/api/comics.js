// src/api/comics.js
const API = "http://localhost:8080/api";

async function http(url, opts = {}) {
  const r = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    ...opts,
  });
  if (!r.ok) {
    const msg = await r.text().catch(() => "");
    throw new Error(msg || `HTTP ${r.status}`);
  }
  const ct = r.headers.get("content-type") || "";
  return ct.includes("application/json") ? r.json() : r.text();
}

export const getComics   = () => http(`${API}/comics`);
export const getComic    = (id) => http(`${API}/comics/${id}`);
export const createComic = (comic) =>
  http(`${API}/comics`, { method: "POST", body: JSON.stringify(comic) });

export const updateComic = (id, comic) =>
  http(`${API}/comics/${id}`, { method: "PUT", body: JSON.stringify(comic) });

export const deleteComic = (id) =>
  http(`${API}/comics/${id}`, { method: "DELETE" });

export async function updateComicPrice(id, price) {
  const existing = await getComic(id);
  return updateComic(id, { ...existing, price });
}

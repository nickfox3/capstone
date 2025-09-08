import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartCtx = createContext(null);
export const useCart = () => useContext(CartCtx);

const LS_KEY = "cv_cart";

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) ?? []; } catch { return []; }
  });

  useEffect(() => { localStorage.setItem(LS_KEY, JSON.stringify(items)); }, [items]);

  const add = (comic, qty = 1) => {
    setItems(prev => {
      const i = prev.findIndex(x => x.id === comic.id);
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], qty: next[i].qty + qty };
        return next;
      }
      return [...prev, {
        id: comic.id, title: comic.title, price: Number(comic.price) || 0,
        imageUrl: comic.imageUrl, qty
      }];
    });
  };
  const remove = (id) => setItems(prev => prev.filter(x => x.id !== id));
  const updateQty = (id, qty) =>
    setItems(prev => prev.map(x => x.id === id ? { ...x, qty: Math.max(1, Number(qty)||1) } : x));
  const clear = () => setItems([]);

  const count = useMemo(() => items.reduce((n, it) => n + it.qty, 0), [items]);
  const subtotal = useMemo(() => items.reduce((s, it) => s + it.price * it.qty, 0), [items]);

  return (
    <CartCtx.Provider value={{ items, add, remove, updateQty, clear, count, subtotal }}>
      {children}
    </CartCtx.Provider>
  );
}

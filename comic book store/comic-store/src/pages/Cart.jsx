import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/Cart.css";

const CART_KEY = "cart";

function Cart() {
  const navigate = useNavigate();

  // -----------------------------
  // Helpers to load/save the cart
  // -----------------------------
  const loadCart = useCallback(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];

      // merge duplicates by id (in case items were added multiple times)
      const merged = Object.values(
        parsed.reduce((map, item) => {
          const key = String(item.id);
          if (!map[key]) {
            map[key] = { ...item, quantity: Number(item.quantity) || 1 };
          } else {
            map[key].quantity += Number(item.quantity) || 1;
          }
          return map;
        }, {})
      );

      return merged;
    } catch (e) {
      console.error("Failed to parse cart from localStorage:", e);
      return [];
    }
  }, []);

  const saveCart = (items) => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  };

  // -----------------------------
  // State
  // -----------------------------
  const [cartItems, setCartItems] = useState([]);

  // On mount, load cart from localStorage
  useEffect(() => {
    setCartItems(loadCart());
  }, [loadCart]);

  // Keep cart in sync across tabs/windows
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === CART_KEY) setCartItems(loadCart());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [loadCart]);

  // -----------------------------
  // Update quantity / remove / clear
  // -----------------------------
  const updateQuantity = (id, newQuantity) => {
    // guard: min 1
    const qty = Math.max(1, Number(newQuantity) || 1);
    setCartItems((prev) => {
      const next = prev.map((item) =>
        item.id === id ? { ...item, quantity: qty } : item
      );
      saveCart(next);
      return next;
    });
  };

  const increment = (id) => {
    setCartItems((prev) => {
      const next = prev.map((item) =>
        item.id === id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
      );
      saveCart(next);
      return next;
    });
  };

  const decrement = (id) => {
    setCartItems((prev) => {
      const next = prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(1, (item.quantity || 1) - 1) } : item
        );
      saveCart(next);
      return next;
    });
  };

  const removeItem = (id) => {
    setCartItems((prev) => {
      const next = prev.filter((item) => item.id !== id);
      saveCart(next);
      return next;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    saveCart([]);
  };

  // -----------------------------
  // Totals
  // -----------------------------
  const calculateSubtotal = (item) =>
    (Number(item.price || 0) * Number(item.quantity || 1)).toFixed(2);

  const calculateTotal = () =>
    cartItems
      .reduce((total, item) => total + Number(item.price || 0) * Number(item.quantity || 1), 0)
      .toFixed(2);

  // -----------------------------
  // Proceed to checkout (stub)
  // -----------------------------
  const goToCheckout = () => {
    // if you have a checkout route:
    navigate("/checkout");
  };

  return (
    <div className="cart-container">
      <h1>Your Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Comic</th>
                <th>Price</th>
                <th style={{ minWidth: 140 }}>Quantity</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="cart-item">
                      <img
                        src={item.imageUrl || item.image || "/placeholder.png"}
                        alt={item.title}
                        className="cart-thumb"
                      />
                      <div className="cart-title">{item.title}</div>
                    </div>
                  </td>
                  <td>${Number(item.price || 0).toFixed(2)}</td>
                  <td>
                    <div className="qty-controls">
                      <button onClick={() => decrement(item.id)} aria-label="Decrease quantity">−</button>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity ?? 1}
                        onChange={(e) => updateQuantity(item.id, e.target.value)}
                      />
                      <button onClick={() => increment(item.id)} aria-label="Increase quantity">+</button>
                    </div>
                  </td>
                  <td>${calculateSubtotal(item)}</td>
                  <td>
                    <button className="remove-btn" onClick={() => removeItem(item.id)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="cart-total">
            <h2>Total: ${calculateTotal()}</h2>
            <div className="cart-actions">
              <button className="clear-btn" onClick={clearCart}>Clear Cart</button>
              <button className="checkout-btn" onClick={goToCheckout}>Checkout</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;

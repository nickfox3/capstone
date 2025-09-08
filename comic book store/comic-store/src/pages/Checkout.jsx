import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/Checkout.css";

const CART_KEY = "cart";

export default function Checkout() {
  const navigate = useNavigate();

  // ----------------------------
  // Form state
  // ----------------------------
  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    email: "",
    paymentMethod: "credit",
  });

  // ----------------------------
  // Load cart from localStorage
  // ----------------------------
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const items = raw ? JSON.parse(raw) : [];
      setCartItems(items);
    } catch {
      setCartItems([]);
    }
  }, []);

  // ----------------------------
  // Totals
  // ----------------------------
  const { itemsTotal, shipping, tax, grandTotal } = useMemo(() => {
    const itemsTotalNum = cartItems.reduce(
      (sum, it) => sum + Number(it.price || 0) * Number(it.quantity || 1),
      0
    );
    const shippingNum = itemsTotalNum > 0 ? 4.99 : 0; // flat rate example
    const taxNum = +(itemsTotalNum * 0.07).toFixed(2); // 7% example
    const grand = +(itemsTotalNum + shippingNum + taxNum).toFixed(2);

    return {
      itemsTotal: +itemsTotalNum.toFixed(2),
      shipping: +shippingNum.toFixed(2),
      tax: taxNum,
      grandTotal: grand,
    };
  }, [cartItems]);

  // ----------------------------
  // Handlers
  // ----------------------------
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    const orderPayload = {
      customer: {
        fullName: formData.fullName,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        zip: formData.zip,
        email: formData.email,
      },
      paymentMethod: formData.paymentMethod,
      items: cartItems.map((it) => ({
        id: it.id,
        title: it.title,
        price: Number(it.price),
        quantity: Number(it.quantity || 1),
      })),
      totals: { itemsTotal, shipping, tax, grandTotal },
      createdAt: new Date().toISOString(),
    };

    console.log("Order Data:", orderPayload);

    // Optional: POST to backend here

    // Clear cart + go somewhere
    localStorage.setItem(CART_KEY, JSON.stringify([]));
    navigate("/cart", { state: { justCheckedOut: true } });
  };

  return (
    <div className="checkout-page">
      <div className="checkout-shell">
        <h1 className="co-title">Checkout</h1>

        {cartItems.length === 0 ? (
          <div className="co-empty">
            Your cart is empty. <button onClick={() => navigate("/shop")}>Go Shopping</button>
          </div>
        ) : (
          <form className="checkout-grid" onSubmit={handleSubmit}>
            {/* SHIPPING */}
            <section className="panel shipping-panel">
              <h2 className="panel-title">Shipping Information</h2>

              <div className="fields">
                <label className="field">
                  <span>Full Name</span>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label className="field">
                  <span>Street Address</span>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                  />
                </label>

                <div className="field-row">
                  <label className="field">
                    <span>City</span>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                    />
                  </label>

                  <label className="field">
                    <span>State</span>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      required
                    />
                  </label>

                  <label className="field">
                    <span>ZIP Code</span>
                    <input
                      type="text"
                      name="zip"
                      value={formData.zip}
                      onChange={handleChange}
                      required
                    />
                  </label>
                </div>

                <label className="field">
                  <span>Email</span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>
            </section>

            {/* PAYMENT */}
            <section className="panel payment-panel">
              <h2 className="panel-title">Payment Method</h2>

              <label className="radio">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="credit"
                  checked={formData.paymentMethod === "credit"}
                  onChange={handleChange}
                />
                <span>Credit Card</span>
              </label>

              <label className="radio">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="paypal"
                  checked={formData.paymentMethod === "paypal"}
                  onChange={handleChange}
                />
                <span>PayPal</span>
              </label>
            </section>

            {/* SUMMARY – spans full width */}
            <section className="panel summary-panel">
              <h2 className="panel-title">Order Summary</h2>

              <div className="summary-body">
                <table className="summary-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th className="qty">Qty</th>
                      <th className="price">Price</th>
                      <th className="amount">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map((it) => {
                      const qty = Number(it.quantity || 1);
                      const amount = (Number(it.price || 0) * qty).toFixed(2);
                      return (
                        <tr key={it.id}>
                          <td className="item-cell">
                            <img
                              src={it.imageUrl || it.image || "/placeholder.png"}
                              alt={it.title}
                            />
                            <span>{it.title}</span>
                          </td>
                          <td className="qty">{qty}</td>
                          <td className="price">${Number(it.price || 0).toFixed(2)}</td>
                          <td className="amount">${amount}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                <div className="totals">
                  <div><span>Items Total</span><b>${itemsTotal.toFixed(2)}</b></div>
                  <div><span>Shipping</span><b>${shipping.toFixed(2)}</b></div>
                  <div><span>Tax</span><b>${tax.toFixed(2)}</b></div>
                  <hr />
                  <div className="grand">
                    <span>Total</span><b>${grandTotal.toFixed(2)}</b>
                  </div>
                </div>
              </div>

              <div className="summary-actions">
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => navigate("/cart")}
                >
                  Back to Cart
                </button>
                <button type="submit" className="place-order-btn">
                  Place Order
                </button>
              </div>
            </section>
          </form>
        )}
      </div>
    </div>
  );
}

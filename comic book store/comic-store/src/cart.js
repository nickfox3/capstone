const CART_KEY = "cart";

export function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

/**
 * Add one item to the cart (merges by id, bumps quantity).
 * Expected fields: { id, title, price, imageUrl?, image?, quantity? }
 */
export function addToCart(raw) {
  const item = {
    id: Number(raw.id),
    title: String(raw.title || ""),
    price: Number(raw.price || 0),
    imageUrl: raw.imageUrl || raw.image || "",
    quantity: Number(raw.quantity || 1),
  };

  const cart = getCart();
  const idx = cart.findIndex((x) => String(x.id) === String(item.id));

  if (idx >= 0) {
    cart[idx].quantity = Number(cart[idx].quantity || 1) + item.quantity;
  } else {
    cart.push(item);
  }

  saveCart(cart);
  return cart;
}

export function removeFromCart(id) {
  saveCart(getCart().filter((x) => String(x.id) !== String(id)));
}

export function clearCart() {
  saveCart([]);
}

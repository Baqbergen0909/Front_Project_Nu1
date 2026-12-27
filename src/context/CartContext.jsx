import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

function getCartKey(user) {
  const identity = String(user?.login || user?.email || user?.name || "guest")
    .trim()
    .toLowerCase();
  return `cinema_cart_${identity || "guest"}`;
}

function readCart(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const { user } = useAuth();
  const storageKey = getCartKey(user);

  const [items, setItems] = useState(() => readCart(storageKey));

  useEffect(() => {
    setItems(readCart(storageKey));
  }, [storageKey]);

  const persist = (next) => {
    setItems(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const addToCart = (item) => {
    const qty = Math.max(1, Number(item.quantity) || 1);
    const price = Number(item.price) || 0;

    setItems((prev) => {
      const idx = prev.findIndex((x) => String(x.id) === String(item.id));
      let next;
      if (idx >= 0) {
        next = prev.map((x, i) =>
          i === idx ? { ...x, quantity: (Number(x.quantity) || 0) + qty } : x
        );
      } else {
        next = [...prev, { ...item, price, quantity: qty }];
      }
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const removeFromCart = (id) => {
    persist(items.filter((x) => String(x.id) !== String(id)));
  };

  const updateQuantity = (id, quantity) => {
    const nextQty = Number(quantity);
    if (nextQty <= 0) {
      removeFromCart(id);
      return;
    }
    persist(
      items.map((x) => (String(x.id) === String(id) ? { ...x, quantity: nextQty } : x))
    );
  };

  const clearCart = () => persist([]);

  const totalCount = items.reduce((sum, x) => sum + (Number(x.quantity) || 0), 0);
  const totalPrice = items.reduce(
    (sum, x) => sum + (Number(x.price) || 0) * (Number(x.quantity) || 0),
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        cart: items,
        totalCount,
        totalPrice,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
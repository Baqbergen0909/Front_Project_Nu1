import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { useAuth } from "./AuthContext";
import { useFavorites } from "./FavoritesContext";
import { useCart } from "./CartContext";

const ActivityContext = createContext(null);

function getUserScope(user) {
  const raw = String(user?.login || user?.email || user?.name || "guest")
    .trim()
    .toLowerCase();
  return raw || "guest";
}

function getLogKey(scope) {
  return `cinema_activity_log_${scope}`;
}

function readLog(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ActivityProvider({ children }) {
  const { user, isAuthenticated, orders } = useAuth();
  const { favorites } = useFavorites();
  const { items: cartItems, totalCount: cartCount, totalPrice: cartTotal } = useCart();

  const scope = getUserScope(user);
  const logKey = getLogKey(scope);

  const [events, setEvents] = useState(() => readLog(logKey));
  const [lastRecalculatedAt, setLastRecalculatedAt] = useState(() => new Date().toISOString());

  useEffect(() => {
    setEvents(readLog(logKey));
    setLastRecalculatedAt(new Date().toISOString());
  }, [logKey]);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === logKey) {
        setEvents(readLog(logKey));
        setLastRecalculatedAt(new Date().toISOString());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [logKey]);

  const recordEvent = useCallback(
    (type, label, meta = null) => {
      const entry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        type,
        label,
        meta,
        timestamp: new Date().toISOString(),
      };

      setEvents((prev) => {
        const next = [entry, ...prev].slice(0, 100);
        try {
          localStorage.setItem(logKey, JSON.stringify(next));
        } catch {
          // ignore storage errors
        }
        return next;
      });
      setLastRecalculatedAt(entry.timestamp);
    },
    [logKey]
  );

  const clearEvents = useCallback(() => {
    setEvents([]);
    try {
      localStorage.removeItem(logKey);
    } catch {
      // ignore storage errors
    }
    setLastRecalculatedAt(new Date().toISOString());
  }, [logKey]);

  const recalculateReport = useCallback(() => {
    setEvents(readLog(logKey));
    setLastRecalculatedAt(new Date().toISOString());
  }, [logKey]);

  const report = useMemo(() => {
    const safeOrders = Array.isArray(orders) ? orders : [];
    const safeFavorites = Array.isArray(favorites) ? favorites : [];
    const safeCart = Array.isArray(cartItems) ? cartItems : [];

    const ordersTotal = safeOrders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    const bookedTicketsCount = safeOrders.reduce((sum, o) => {
      const itemsSum = (o.items || []).reduce((s, it) => s + (Number(it.quantity) || 0), 0);
      return sum + itemsSum;
    }, 0);

    const lastEvent = events[0] || null;

    return {
      scope,
      isAuthenticated,
      accountLabel: isAuthenticated ? user?.login || user?.name || "Аккаунт" : "Гость",
      favoritesCount: safeFavorites.length,
      cartPositionsCount: safeCart.length,
      cartTicketsCount: Number(cartCount) || 0,
      cartTotal: Number(cartTotal) || 0,
      ordersCount: safeOrders.length,
      bookedTicketsCount,
      ordersTotal,
      combinedVolume: (Number(cartTotal) || 0) + ordersTotal,
      eventsCount: events.length,
      lastEventAt: lastEvent?.timestamp || null,
      lastRecalculatedAt,
    };
  }, [scope, isAuthenticated, user, favorites, cartItems, cartCount, cartTotal, orders, events, lastRecalculatedAt]);

  return (
    <ActivityContext.Provider
      value={{
        events,
        report,
        recordEvent,
        clearEvents,
        recalculateReport,
      }}
    >
      {children}
    </ActivityContext.Provider>
  );
}

export function useActivity() {
  const ctx = useContext(ActivityContext);
  if (!ctx) {
    throw new Error("useActivity must be used within ActivityProvider");
  }
  return ctx;
}
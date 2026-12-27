import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

const AUTH_STORAGE_KEY = "cinema_auth_user";
const USERS_STORAGE_KEY = "cinema_registered_users_v1";

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function getLoginKey(u) {
  return String(u?.login || u?.username || u?.name || "")
    .trim()
    .toLowerCase();
}

function getOrdersKey(u) {
  const identity = getLoginKey(u) || "guest";
  return `cinema_orders_${identity}`;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readJson(AUTH_STORAGE_KEY, null));
  const [orders, setOrders] = useState(() => {
    const initialUser = readJson(AUTH_STORAGE_KEY, null);
    const saved = readJson(getOrdersKey(initialUser), []);
    return Array.isArray(saved) ? saved : [];
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }

    const savedOrders = readJson(getOrdersKey(user), []);
    setOrders(Array.isArray(savedOrders) ? savedOrders : []);
  }, [user]);

  const syncUserRecord = (updatedUser) => {
    const existing = readJson(USERS_STORAGE_KEY, []);
    const list = Array.isArray(existing) ? existing : [];
    const key = getLoginKey(updatedUser);
    const nextList = list.map((u) => (getLoginKey(u) === key ? { ...u, ...updatedUser } : u));
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // ignore storage errors
    }
  };

  const register = (userData) => {
    const cleanLogin = String(userData?.login || userData?.name || "").trim();
    const normalizedUser = {
      avatar: "",
      role: "Зритель",
      ...userData,
      login: cleanLogin,
      name: cleanLogin,
    };

    const existing = readJson(USERS_STORAGE_KEY, []);
    const list = Array.isArray(existing) ? existing : [];
    const filtered = list.filter((u) => getLoginKey(u) !== cleanLogin.toLowerCase());

    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([...filtered, normalizedUser]));
    } catch {
      // ignore storage errors
    }

    setUser(normalizedUser);
    return normalizedUser;
  };

  const login = (credentialsOrUser) => {
    if (credentialsOrUser && typeof credentialsOrUser === "object") {
      const cleanLogin = String(
        credentialsOrUser.login || credentialsOrUser.name || ""
      ).trim();
      const existing = readJson(USERS_STORAGE_KEY, []);
      const stored = Array.isArray(existing)
        ? existing.find((u) => getLoginKey(u) === cleanLogin.toLowerCase())
        : null;

      const normalizedUser = {
        avatar: "",
        role: "Зритель",
        ...(stored || {}),
        ...credentialsOrUser,
        login: cleanLogin,
        name: cleanLogin,
      };
      setUser(normalizedUser);
      return normalizedUser;
    }

    return null;
  };

  const updateProfile = (patch) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...patch };
      syncUserRecord(updated);
      return updated;
    });
  };

  const updateAvatar = (avatarDataUrl) => {
    updateProfile({ avatar: avatarDataUrl || "" });
  };

  const addOrder = (orderPayload) => {
    const newOrder = {
      id: orderPayload.id || Date.now().toString().slice(-6),
      date:
        orderPayload.date ||
        new Date().toLocaleDateString("ru-RU", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
      status: orderPayload.status || "Забронировано",
      items: orderPayload.items || [],
      total: Number(orderPayload.total) || 0,
    };

    setOrders((prev) => {
      const next = [newOrder, ...prev];
      try {
        localStorage.setItem(getOrdersKey(user), JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });

    return newOrder;
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      localStorage.removeItem("user");
      localStorage.removeItem("authUser");
      localStorage.removeItem("isAuthenticated");
    } catch {
      // ignore storage errors
    }
  };

  const isAuthenticated = Boolean(user);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        orders,
        addOrder,
        login,
        register,
        logout,
        updateProfile,
        updateAvatar,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
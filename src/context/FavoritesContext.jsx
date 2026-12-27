import { createContext, useContext, useState, useEffect, useRef } from "react";
import { useAuth } from "./AuthContext";

const FavoritesContext = createContext(null);

function getFavoritesKey(user) {
  const identity = String(user?.login || user?.email || user?.name || "guest")
    .trim()
    .toLowerCase();
  return `cinema_favorites_${identity || "guest"}`;
}

function readFavorites(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.map(Number).filter((id) => !Number.isNaN(id)))];
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }) {
  const { user } = useAuth();
  const storageKey = getFavoritesKey(user);
  const activeKeyRef = useRef(storageKey);

  const [favorites, setFavorites] = useState(() => readFavorites(storageKey));

  useEffect(() => {
    const nextFavorites = readFavorites(storageKey);
    activeKeyRef.current = storageKey;
    setFavorites(nextFavorites);
  }, [storageKey]);

  const persistFavorites = (key, nextList) => {
    try {
      localStorage.setItem(key, JSON.stringify(nextList));
    } catch {
      // ignore storage errors
    }
  };

  const isFavorite = (movieId) => favorites.includes(Number(movieId));

  const toggleFavorite = (movieId) => {
    const id = Number(movieId);
    if (Number.isNaN(id)) return;

    const key = activeKeyRef.current;
    setFavorites((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      persistFavorites(key, next);
      return next;
    });
  };

  const clearFavorites = () => {
    const key = activeKeyRef.current;
    setFavorites([]);
    persistFavorites(key, []);
  };

  const favoritesCount = favorites.length;

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        favoritesCount,
        count: favoritesCount,
        isFavorite,
        toggleFavorite,
        clearFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error("useFavorites must be used within FavoritesProvider");
  }
  return ctx;
}
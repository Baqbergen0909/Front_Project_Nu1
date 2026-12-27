import { NavLink } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

export default function Navigation() {
  const { favoritesCount } = useFavorites();

  const linkStyle = ({ isActive }) => ({
    color: isActive ? "#e50914" : "inherit",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "14px",
  });

  return (
    <nav style={{ display: "flex", gap: "18px", alignItems: "center", flexWrap: "wrap" }}>
      <NavLink to="/" style={linkStyle} end>
        Главная
      </NavLink>
      <NavLink to="/movies" style={linkStyle}>
        Фильмы
      </NavLink>
      <NavLink to="/favorites" style={linkStyle}>
        Избранное ({favoritesCount})
      </NavLink>
    </nav>
  );
}
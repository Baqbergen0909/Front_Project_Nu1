import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

export default function Card({
  id,
  title,
  description,
  imageUrl,
  rating,
  genre,
  year,
  size = "medium",
  children,
  style = {},
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const paddings = { small: "12px", medium: "18px", large: "26px" };

  if (children) {
    return (
      <div
        style={{
          borderRadius: "14px",
          border: "1px solid rgba(150,150,150,0.25)",
          padding: paddings[size] || paddings.medium,
          background: "rgba(255,255,255,0.03)",
          ...style,
        }}
      >
        {title && <h3 style={{ marginTop: 0, marginBottom: "12px" }}>{title}</h3>}
        {children}
      </div>
    );
  }

  const fav = id !== undefined ? isFavorite(id) : false;
  const isNew = Number(year) >= 2024;

  return (
    <div
      style={{
        borderRadius: "14px",
        overflow: "hidden",
        border: "1px solid rgba(150,150,150,0.25)",
        background: "rgba(255,255,255,0.03)",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        ...style,
      }}
    >
      {isNew && (
        <span
          style={{
            position: "absolute",
            top: "10px",
            left: "10px",
            zIndex: 10,
            padding: "4px 10px",
            borderRadius: "999px",
            background: "#e50914",
            color: "#fff",
            fontSize: "11px",
            fontWeight: 800,
            letterSpacing: "0.4px",
          }}
        >
          НОВИНКА
        </span>
      )}

      {id !== undefined && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(id);
          }}
          aria-label={fav ? "Убрать из избранного" : "Добавить в избранное"}
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            zIndex: 10,
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.3)",
            background: "rgba(0,0,0,0.7)",
            color: "#fff",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          {fav ? "❤️" : "🤍"}
        </button>
      )}

      <Link
        to={`/movies/${id}`}
        style={{ textDecoration: "none", color: "inherit", display: "flex", flexDirection: "column", flex: 1 }}
      >
        {imageUrl && (
          <img
            src={imageUrl}
            alt={title}
            style={{ width: "100%", height: "200px", objectFit: "cover" }}
          />
        )}
        <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "8px", alignItems: "flex-start" }}>
            <h3 style={{ margin: 0, fontSize: "17px" }}>{title}</h3>
            {genre && <span style={{ fontSize: "12px", opacity: 0.75, whiteSpace: "nowrap" }}>{genre}</span>}
          </div>

          {year && (
            <div style={{ fontSize: "13px", opacity: 0.8 }}>
              Дата выхода: <b>{year}</b>
            </div>
          )}

          {description && (
            <p style={{ margin: 0, fontSize: "13px", opacity: 0.8, lineHeight: "1.4" }}>{description}</p>
          )}

          {rating !== undefined && (
            <div style={{ marginTop: "auto", color: "#f5c518", fontWeight: 700, fontSize: "14px" }}>
              ★ {rating}
            </div>
          )}
        </div>
      </Link>
    </div>
  );
}
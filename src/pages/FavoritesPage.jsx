import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { cinemaApi } from "../services/api";
import { useFetch } from "../hooks/useFetch";
import { useFavorites } from "../context/FavoritesContext";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { formatPrice } from "../utils/helpers";
import Card from "../components/Card";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import CinemaBookingModal from "../components/CinemaBookingModal";

export default function FavoritesPage() {
  const { favorites, clearFavorites } = useFavorites();
  const { data: allMovies } = useFetch(cinemaApi.getMovies, []);
  const { addToCart } = useCart();
  const { addOrder } = useAuth();
  const navigate = useNavigate();

  const [bookingMovie, setBookingMovie] = useState(null);
  const [bookingNotice, setBookingNotice] = useState("");

  const resolvedFavorites = useMemo(() => {
    if (!Array.isArray(favorites) || favorites.length === 0) return [];
    const byId = new Map((allMovies || []).map((m) => [String(m.id), m]));

    return favorites
      .map((item) => {
        if (item && typeof item === "object") {
          const full = byId.get(String(item.id));
          return full ? { ...full, ...item } : item;
        }
        return byId.get(String(item)) || null;
      })
      .filter(Boolean);
  }, [favorites, allMovies]);

  const handleConfirmBooking = ({ movie, cinema, time, seats, unitPrice, totalPrice }) => {
    const bookingId = `${movie.id}-${cinema.id}-${time}-${seats.join("-")}`;
    const bookingTitle = `${movie.title} • ${cinema.name} (${time}) — места: ${seats.join(", ")}`;

    addToCart?.({
      id: bookingId,
      movieId: movie.id,
      title: bookingTitle,
      price: unitPrice,
      quantity: seats.length,
      image: movie.image || movie.imageUrl,
      cinema: cinema.name,
      time,
      seats,
    });

    addOrder?.({
      items: [{ id: bookingId, title: bookingTitle, price: unitPrice, quantity: seats.length }],
      total: totalPrice,
      status: "Забронировано",
    });

    setBookingNotice(
      `Забронировано: «${movie.title}» (${cinema.name}, ${time}, места: ${seats.join(", ")}) на ${formatPrice(totalPrice)}`
    );
  };

  if (resolvedFavorites.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "40px 0" }}>
        <EmptyState message="В избранном пока нет фильмов" />
        <Link to="/movies" style={{ textDecoration: "none", display: "inline-block", marginTop: "16px" }}>
          <Button type="button">Перейти в каталог</Button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", marginBottom: "20px" }}>
        <h1 style={{ margin: 0 }}>Избранное ({resolvedFavorites.length})</h1>
        <Button type="button" variant="secondary" onClick={clearFavorites}>Очистить избранное</Button>
      </div>

      {bookingNotice && (
        <div style={{ marginBottom: "18px", padding: "12px 16px", borderRadius: "10px", background: "rgba(40,167,69,0.18)", border: "1px solid rgba(40,167,69,0.45)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px", fontSize: "14px" }}>
          <span>{bookingNotice}</span>
          <div style={{ display: "flex", gap: "8px" }}>
            <Button type="button" onClick={() => navigate("/cart")}>Открыть корзину</Button>
            <Button type="button" variant="secondary" onClick={() => navigate("/profile/orders")}>Мои билеты</Button>
          </div>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px", margin: "24px 0" }}>
        {resolvedFavorites.map((movie) => (
          <div
            key={movie.id}
            onClickCapture={(e) => {
              if (e.target.closest("button")) return;
              e.preventDefault();
              e.stopPropagation();
              setBookingMovie(movie);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setBookingMovie(movie);
              }
            }}
            style={{ cursor: "pointer", display: "flex", flexDirection: "column" }}
          >
            <Card
              id={movie.id}
              title={movie.title}
              description={movie.desc || movie.description}
              imageUrl={movie.image || movie.imageUrl}
              rating={movie.rating}
              genre={movie.genre}
              year={movie.year}
            />
          </div>
        ))}
      </div>

      <CinemaBookingModal isOpen={Boolean(bookingMovie)} movie={bookingMovie} onClose={() => setBookingMovie(null)} onBook={handleConfirmBooking} />
    </div>
  );
}
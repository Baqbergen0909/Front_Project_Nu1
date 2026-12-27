import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { cinemaApi } from "../services/api";
import { useFetch } from "../hooks/useFetch";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { formatPrice } from "../utils/helpers";
import Card from "../components/Card";
import CategoryFilter from "../components/CategoryFilter";
import Input from "../components/Input";
import Button from "../components/Button";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import CinemaBookingModal from "../components/CinemaBookingModal";

export default function MoviesPage() {
  const { data: movies, loading, error, refetch } = useFetch(cinemaApi.getMovies, []);
  const { addToCart } = useCart();
  const { addOrder } = useAuth();
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState("Все");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [bookingMovie, setBookingMovie] = useState(null);
  const [bookingNotice, setBookingNotice] = useState("");

  const categories = useMemo(() => {
    if (!movies) return ["Все"];
    const unique = new Set(movies.map((m) => m.genre).filter(Boolean));
    return ["Все", ...Array.from(unique)];
  }, [movies]);

  const filteredMovies = useMemo(() => {
    if (!movies) return [];
    const query = searchQuery.trim().toLowerCase();

    const filtered = movies.filter((movie) => {
      const matchesCategory =
        selectedCategory === "Все" || movie.genre === selectedCategory;
      const matchesSearch =
        !query ||
        String(movie.title || "").toLowerCase().includes(query) ||
        String(movie.desc || "").toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    if (sortBy === "rating") {
      return [...filtered].sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
    }
    if (sortBy === "newest") {
      return [...filtered].sort((a, b) => Number(b.year || 0) - Number(a.year || 0));
    }
    return filtered;
  }, [movies, selectedCategory, searchQuery, sortBy]);

  const handleConfirmBooking = ({ movie, cinema, time, seats, unitPrice, totalPrice }) => {
    const bookingId = `${movie.id}-${cinema.id}-${time}-${seats.join("-")}`;
    const bookingTitle = `${movie.title} • ${cinema.name} (${time}) — места: ${seats.join(", ")}`;

    if (typeof addToCart === "function") {
      addToCart({
        id: bookingId,
        movieId: movie.id,
        title: bookingTitle,
        price: unitPrice,
        quantity: seats.length,
        image: movie.image,
        cinema: cinema.name,
        time,
        seats,
      });
    }

    if (typeof addOrder === "function") {
      addOrder({
        items: [
          {
            id: bookingId,
            title: bookingTitle,
            price: unitPrice,
            quantity: seats.length,
          },
        ],
        total: totalPrice,
        status: "Забронировано",
      });
    }

    setBookingNotice(
      `Забронировано: «${movie.title}» (${cinema.name}, ${time}, места: ${seats.join(", ")}) на ${formatPrice(totalPrice)}`
    );
  };

  if (loading) return <Loader text="Загрузка каталога фильмов..." />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        <h1 style={{ margin: 0 }}>Каталог фильмов</h1>

        <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
          <Input
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Поиск фильма..."
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              padding: "10px 12px",
              borderRadius: "8px",
              border: "1px solid rgba(150,150,150,0.4)",
              background: "#1e1e2a",
              color: "#fff",
            }}
          >
            <option value="default">По умолчанию</option>
            <option value="rating">По рейтингу</option>
            <option value="newest">Сначала новые</option>
          </select>
        </div>
      </div>

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {bookingNotice && (
        <div
          style={{
            marginTop: "16px",
            padding: "12px 16px",
            borderRadius: "10px",
            background: "rgba(40,167,69,0.18)",
            border: "1px solid rgba(40,167,69,0.45)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "10px",
            fontSize: "14px",
          }}
        >
          <span>{bookingNotice}</span>
          <div style={{ display: "flex", gap: "8px" }}>
            <Button type="button" onClick={() => navigate("/cart")}>
              Открыть корзину
            </Button>
            <Button type="button" variant="secondary" onClick={() => navigate("/profile/orders")}>
              Мои билеты
            </Button>
          </div>
        </div>
      )}

      {filteredMovies.length === 0 ? (
        <EmptyState message="Фильмы по вашему запросу не найдены" />
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "24px",
            margin: "24px 0",
          }}
        >
          {filteredMovies.map((movie) => (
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
                description={movie.desc}
                imageUrl={movie.image}
                rating={movie.rating}
                genre={movie.genre}
                year={movie.year}
              />
            </div>
          ))}
        </div>
      )}

      <CinemaBookingModal
        isOpen={Boolean(bookingMovie)}
        movie={bookingMovie}
        onClose={() => setBookingMovie(null)}
        onBook={handleConfirmBooking}
      />
    </div>
  );
}
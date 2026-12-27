import { useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { cinemaApi } from "../services/api";
import { useFetch } from "../hooks/useFetch";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/helpers";
import Button from "../components/Button";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function MovieDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  const fetchMovie = useCallback(() => cinemaApi.getMovieById(id), [id]);
  const { data: movie, loading, error, refetch } = useFetch(fetchMovie, [fetchMovie]);

  if (loading) return <Loader text="Загрузка информации о фильме..." />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;

  return (
    <div style={{ maxWidth: "860px", margin: "20px auto" }}>
      <Button variant="secondary" onClick={() => navigate(-1)} style={{ marginBottom: "20px" }}>
        ← Назад
      </Button>

      <div style={{ display: "flex", gap: "28px", flexWrap: "wrap", padding: "24px", borderRadius: "14px", border: "1px solid rgba(150,150,150,0.25)" }}>
        <img src={movie.image} alt={movie.title} style={{ width: "100%", maxWidth: "340px", borderRadius: "10px", objectFit: "cover" }} />

        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "12px" }}>
          <h1>{movie.title}</h1>
          <p style={{ opacity: 0.8 }}>Жанр: <b>{movie.genre}</b> | Год: <b>{movie.year}</b> | Рейтинг: <b>★ {movie.rating}</b></p>
          <p style={{ lineHeight: "1.6" }}>{movie.desc}</p>

          <div style={{ marginTop: "auto", paddingTop: "16px", borderTop: "1px solid rgba(150,150,150,0.2)" }}>
            <p style={{ marginBottom: "10px" }}>Цена билета: <b>{formatPrice(movie.price)}</b></p>
            <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "14px" }}>
              <Button variant="secondary" onClick={() => setQty((prev) => Math.max(1, prev - 1))}>-</Button>
              <span style={{ fontWeight: "bold", fontSize: "16px" }}>{qty}</span>
              <Button variant="secondary" onClick={() => setQty((prev) => prev + 1)}>+</Button>
            </div>
            <Button onClick={() => addToCart(movie, qty)}>
              Добавить в корзину ({formatPrice(movie.price * qty)})
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div style={{ textAlign: "center", padding: "80px 20px" }}>
      <h1 style={{ fontSize: "72px", color: "#e50914", margin: 0 }}>404</h1>
      <h2>Упс! Страница не найдена</h2>
      <p style={{ color: "#aaa", marginBottom: "30px" }}>Запрошенная страница не существует или была перемещена.</p>
      <Link to="/" style={{ backgroundColor: "#e50914", color: "#fff", padding: "12px 24px", borderRadius: "20px", textDecoration: "none", fontWeight: "bold" }}>
        Вернуться на главную
      </Link>
    </div>
  );
}
import { Link } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import StatCard from "../components/StatCard";
import SectionHeader from "../components/SectionHeader";
import Card from "../components/Card";
import { initialMoviesData } from "../data/moviesData";

export default function HomePage() {
  const popularMovies = initialMoviesData.slice(0, 3);

  return (
    <div>
      <HeroSection
        heading="Смотрите лучшие фильмы в 4K"
        subheading="Тысячи фильмов и сериалов по одной подписке."
        buttonText="Смотреть каталог"
        bgImage="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80"
      />

      <SectionHeader title="Показатели сервиса" subtitle="Аналитика просмотров" />
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", marginBottom: "40px" }}>
        <StatCard title="Всего фильмов" value="12,450" change={12} isPositive={true} />
        <StatCard title="Активных пользователей" value="84,200" change={8} isPositive={true} />
        <StatCard title="Часов просмотров" value="1.2M" change={3} isPositive={true} />
      </div>

      <SectionHeader title="Популярное сейчас" subtitle="Хиты просмотров" align="center" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 320px))", justifyContent: "center", gap: "25px", margin: "20px 0 30px" }}>
        {popularMovies.map((movie) => (
          <Card
            key={movie.id}
            id={movie.id}
            title={movie.title}
            description={movie.desc}
            imageUrl={movie.image}
            rating={movie.rating}
            genre={movie.genre}
            year={movie.year}
          />
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <Link to="/movies" style={{ display: "inline-block", backgroundColor: "#e50914", color: "#fff", padding: "12px 28px", borderRadius: "25px", textDecoration: "none", fontWeight: "bold" }}>
          Открыть весь каталог →
        </Link>
      </div>
    </div>
  );
}
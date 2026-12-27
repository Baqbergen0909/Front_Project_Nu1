import { memo } from "react";
import Card from "../Card";
import EmptyState from "../EmptyState";

const MovieList = memo(function MovieList({ movies, emptyMessage }) {
  if (!movies || movies.length === 0) {
    return <EmptyState message={emptyMessage || "Фильмы не найдены"} />;
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "24px",
        margin: "24px 0",
      }}
    >
      {movies.map((movie) => (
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
  );
});

export default MovieList;
export default function RatingStars({ score, reviewsCount }) {
  const stars = "★".repeat(Math.round(score)) + "☆".repeat(5 - Math.round(score));
  return (
    <div style={{ color: "#ffc107", fontSize: "14px", display: "flex", gap: "5px", alignItems: "center" }}>
      <span>{stars}</span>
      <span style={{ color: "#fff", fontWeight: "bold" }}>{score}</span>
      <span style={{ color: "#777", fontSize: "12px" }}>({reviewsCount})</span>
    </div>
  );
}
export default function CategoryFilter({ categories, activeCategory, onSelectCategory }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "12px", margin: "30px 0 35px", flexWrap: "wrap" }}>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelectCategory(cat)}
          style={{
            padding: "10px 22px",
            borderRadius: "30px",
            border: "none",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "14px",
            transition: "all 0.25s ease",
            backgroundColor: activeCategory === cat ? "#e50914" : "#1e1e28",
            color: activeCategory === cat ? "#fff" : "#a0a0b0",
            boxShadow: activeCategory === cat ? "0 4px 15px rgba(229, 9, 20, 0.4)" : "none"
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
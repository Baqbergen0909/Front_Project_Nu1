export default function TestimonialCard({ authorName, authorRole, avatar, text, date }) {
  return (
    <div style={{ background: "#222", padding: "15px", borderRadius: "8px", color: "#fff", width: "300px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
        <img src={avatar} alt={authorName} style={{ width: "40px", height: "40px", borderRadius: "50%" }} />
        <div>
          <div style={{ fontWeight: "bold", fontSize: "14px" }}>{authorName}</div>
          <div style={{ fontSize: "11px", color: "#888" }}>{authorRole} • {date}</div>
        </div>
      </div>
      <p style={{ fontSize: "13px", color: "#ddd", fontStyle: "italic" }}>"{text}"</p>
    </div>
  );
}
export default function StatCard({ title, value, change, isPositive }) {
  return (
    <div style={{ background: "#222", padding: "15px", borderRadius: "8px", color: "#fff", flex: 1 }}>
      <span style={{ fontSize: "12px", color: "#aaa" }}>{title}</span>
      <h2 style={{ margin: "10px 0" }}>{value}</h2>
      <span style={{ color: isPositive ? "#4caf50" : "#f44336", fontSize: "12px" }}>
        {isPositive ? "▲" : "▼"} {change}%
      </span>
    </div>
  );
}
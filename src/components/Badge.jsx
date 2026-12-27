export default function Badge({ label, colorScheme = "green" }) {
  const colors = {
    green: "#2e7d32",
    red: "#c62828",
    yellow: "#f57f17"
  };

  return (
    <span style={{ backgroundColor: colors[colorScheme], color: "#fff", padding: "2px 8px", borderRadius: "4px", fontSize: "11px" }}>
      {label}
    </span>
  );
}
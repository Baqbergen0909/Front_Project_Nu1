export default function SectionHeader({ title, subtitle, align = "left" }) {
  return (
    <div style={{ textAlign: align, margin: "30px 0 15px", color: "#fff" }}>
      <h2>{title}</h2>
      {subtitle && <p style={{ color: "#888", fontSize: "14px" }}>{subtitle}</p>}
    </div>
  );
}
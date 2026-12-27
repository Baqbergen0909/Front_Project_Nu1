// src/components/common/Loader.jsx
export default function Loader({ text = "Загрузка..." }) {
  return (
    <div style={{ textAlign: "center", padding: "50px 20px", opacity: 0.8 }}>
      <div style={{ fontSize: "28px", marginBottom: "8px" }}>⏳</div>
      <p>{text}</p>
    </div>
  );
}
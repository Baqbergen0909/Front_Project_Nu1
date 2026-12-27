// src/components/common/EmptyState.jsx
export default function EmptyState({ message = "Ничего не найдено", action }) {
  return (
    <div style={{ textAlign: "center", padding: "50px 20px", opacity: 0.75 }}>
      <p style={{ fontSize: "16px", marginBottom: "14px" }}>{message}</p>
      {action}
    </div>
  );
}
// src/components/common/ErrorMessage.jsx
import Button from "./Button";

export default function ErrorMessage({ message = "Произошла ошибка", onRetry }) {
  return (
    <div style={{ textAlign: "center", padding: "40px 20px", color: "#e50914" }}>
      <p style={{ marginBottom: "12px", fontWeight: "600" }}>⚠️ {message}</p>
      {onRetry && <Button onClick={onRetry}>Повторить</Button>}
    </div>
  );
}
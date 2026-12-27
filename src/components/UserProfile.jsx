import { useNavigate } from "react-router-dom";

export default function UserProfile({ user }) {
  const navigate = useNavigate();

  const loginLabel = String(user?.login || user?.name || "U").trim();
  const initial = loginLabel.charAt(0).toUpperCase() || "U";
  const avatarUrl = user?.avatar || "";

  return (
    <button
      type="button"
      onClick={() => navigate("/profile")}
      title={`Открыть профиль (${loginLabel})`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        padding: "3px 10px 3px 3px",
        borderRadius: "999px",
        border: "1px solid rgba(150,150,150,0.35)",
        background: "transparent",
        color: "inherit",
        cursor: "pointer",
        fontWeight: 600,
        fontSize: "13px",
      }}
    >
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt={loginLabel}
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            objectFit: "cover",
            display: "block",
          }}
        />
      ) : (
        <span
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            background: "#e50914",
            color: "#fff",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
            fontSize: "14px",
            flexShrink: 0,
          }}
        >
          {initial}
        </span>
      )}
      <span>{loginLabel}</span>
    </button>
  );
}
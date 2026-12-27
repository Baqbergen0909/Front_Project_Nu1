export default function Button({
  children,
  variant = "primary",
  disabled = false,
  onClick,
  type = "button",
  style = {},
}) {
  const variants = {
    primary: { background: "#e50914", color: "#ffffff", border: "none" },
    secondary: { background: "transparent", color: "inherit", border: "1px solid rgba(150,150,150,0.4)" },
    danger: { background: "#b00020", color: "#ffffff", border: "none" },
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={{
        padding: "10px 18px",
        borderRadius: "8px",
        fontWeight: "600",
        fontSize: "14px",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "opacity 0.2s",
        ...variants[variant],
        ...style,
      }}
    >
      {children}
    </button>
  );
}
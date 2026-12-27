export default function Input({
  label,
  value,
  defaultValue,
  onChange,
  error,
  type = "text",
  placeholder = "",
  name,
  style = {},
}) {
  const isControlled = value !== undefined;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px", width: "100%" }}>
      {label && <label style={{ fontWeight: "600", fontSize: "14px" }}>{label}</label>}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        {...(isControlled
          ? {
              value,
              onChange: (e) => (onChange ? onChange(e.target ? e.target.value : e, e) : undefined),
            }
          : { defaultValue })}
        style={{
          padding: "10px 12px",
          borderRadius: "8px",
          border: `1px solid ${error ? "#e50914" : "rgba(150,150,150,0.35)"}`,
          background: "transparent",
          color: "inherit",
          fontSize: "14px",
          outline: "none",
          ...style,
        }}
      />
      {error && <span style={{ color: "#e50914", fontSize: "12px" }}>{error}</span>}
    </div>
  );
}
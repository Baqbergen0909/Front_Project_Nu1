import { forwardRef } from "react";

const SearchInput = forwardRef(function SearchInput({ value, onChange, placeholder = "Поиск фильма..." }, ref) {
  return (
    <input
      ref={ref}
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      style={{
        padding: "10px 16px",
        borderRadius: "24px",
        border: "1px solid rgba(150,150,150,0.4)",
        background: "transparent",
        color: "inherit",
        fontSize: "14px",
        width: "100%",
        maxWidth: "300px",
      }}
    />
  );
});

export default SearchInput;
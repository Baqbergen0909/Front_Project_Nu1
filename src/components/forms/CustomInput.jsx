import { forwardRef, useImperativeHandle, useRef, useState } from "react";

const CustomInput = forwardRef(function CustomInput({ placeholder = "Введите текст..." }, ref) {
  const inputRef = useRef(null);
  const [val, setVal] = useState("");

  useImperativeHandle(ref, () => ({
    focus() {
      inputRef.current?.focus();
    },
    clear() {
      setVal("");
    },
    getValue() {
      return val;
    },
  }));

  return (
    <input
      ref={inputRef}
      type="text"
      value={val}
      onChange={(e) => setVal(e.target.value)}
      placeholder={placeholder}
      style={{
        padding: "10px 12px",
        borderRadius: "8px",
        border: "1px solid rgba(150,150,150,0.4)",
        background: "transparent",
        color: "inherit",
        fontSize: "14px",
      }}
    />
  );
});

export default CustomInput;
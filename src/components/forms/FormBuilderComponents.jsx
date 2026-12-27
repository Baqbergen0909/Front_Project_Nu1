import { useState } from "react";
import { useFormBuilder } from "../../context/FormContext";
import Button from "../Button";

export function DynamicField({ field, value, error, onChange }) {
  const baseStyle = {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: `1px solid ${error ? "#e50914" : "rgba(150,150,150,0.4)"}`,
    background: "transparent",
    color: "inherit",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <label style={{ fontWeight: "600", fontSize: "14px" }}>
        {field.label} {field.required && <span style={{ color: "#e50914" }}>*</span>}
      </label>

      {field.type === "select" ? (
        <select value={value || ""} onChange={(e) => onChange(field.id, e.target.value)} style={baseStyle}>
          <option value="">-- Выберите --</option>
          {(field.options || ["Стандарт", "VIP"]).map((opt, idx) => (
            <option key={idx} value={opt} style={{ color: "#000" }}>
              {opt}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={field.type}
          value={value || ""}
          onChange={(e) => onChange(field.id, e.target.value)}
          style={baseStyle}
        />
      )}

      {error && <span style={{ color: "#e50914", fontSize: "12px" }}>{error}</span>}
    </div>
  );
}

export function FieldEditor({ field }) {
  const { updateField, removeField } = useFormBuilder();

  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        alignItems: "center",
        flexWrap: "wrap",
        padding: "12px",
        borderRadius: "8px",
        border: "1px solid rgba(150,150,150,0.3)",
      }}
    >
      <input
        type="text"
        value={field.label}
        onChange={(e) => updateField(field.id, { label: e.target.value })}
        placeholder="Название поля"
        style={{ padding: "8px", borderRadius: "6px", border: "1px solid rgba(150,150,150,0.4)", background: "transparent", color: "inherit", flex: 1 }}
      />

      <select
        value={field.type}
        onChange={(e) => updateField(field.id, { type: e.target.value })}
        style={{ padding: "8px", borderRadius: "6px", border: "1px solid rgba(150,150,150,0.4)", background: "#1e1e2a", color: "#fff" }}
      >
        <option value="text">text</option>
        <option value="email">email</option>
        <option value="number">number</option>
        <option value="select">select</option>
      </select>

      <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px" }}>
        <input
          type="checkbox"
          checked={field.required}
          onChange={(e) => updateField(field.id, { required: e.target.checked })}
        />
        Обязательное
      </label>

      <Button variant="danger" onClick={() => removeField(field.id)}>
        Удалить
      </Button>
    </div>
  );
}

export function FormBuilder() {
  const { fields, addField, undo, redo, canUndo, canRedo } = useFormBuilder();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <Button onClick={addField}>+ Добавить поле</Button>
        <Button variant="secondary" disabled={!canUndo} onClick={undo}>
          Undo
        </Button>
        <Button variant="secondary" disabled={!canRedo} onClick={redo}>
          Redo
        </Button>
      </div>

      {fields.map((field) => (
        <FieldEditor key={field.id} field={field} />
      ))}
    </div>
  );
}

export function FormPreview() {
  const { fields, values, errors, updateValue, validateForm, resetForm } = useFormBuilder();
  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setSubmittedData({ ...values });
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {fields.map((field) => (
          <DynamicField
            key={field.id}
            field={field}
            value={values[field.id]}
            error={errors[field.id]}
            onChange={updateValue}
          />
        ))}

        <div style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
          <Button type="submit">Submit</Button>
          <Button
            variant="secondary"
            onClick={() => {
              resetForm();
              setSubmittedData(null);
            }}
          >
            Сбросить
          </Button>
        </div>
      </form>

      {submittedData && (
        <pre style={{ marginTop: "16px", padding: "12px", borderRadius: "8px", background: "rgba(40,167,69,0.15)", fontSize: "13px" }}>
          {JSON.stringify(submittedData, null, 2)}
        </pre>
      )}
    </div>
  );
}
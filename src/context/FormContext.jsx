import { createContext, useContext, useReducer } from "react";
import { validateEmail } from "../utils/helpers";

const FormContext = createContext();

const initialFormState = {
  past: [],
  present: {
    fields: [
      { id: "f1", label: "Имя зрителя", type: "text", required: true, options: [] },
      { id: "f2", label: "Email для билета", type: "email", required: true, options: [] },
    ],
    values: {},
    errors: {},
  },
  future: [],
};

export function defaultFormReducer(state, action) {
  const { past, present, future } = state;

  switch (action.type) {
    case "ADD_FIELD": {
      const newField = {
        id: `field_${Date.now()}`,
        label: "Новое поле",
        type: "text",
        required: false,
        options: ["Вариант 1", "Вариант 2"],
      };
      return {
        past: [...past, present],
        present: { ...present, fields: [...present.fields, newField] },
        future: [],
      };
    }

    case "REMOVE_FIELD": {
      const updatedFields = present.fields.filter((f) => f.id !== action.payload);
      const updatedValues = { ...present.values };
      delete updatedValues[action.payload];
      return {
        past: [...past, present],
        present: { ...present, fields: updatedFields, values: updatedValues },
        future: [],
      };
    }

    case "UPDATE_FIELD": {
      const updatedFields = present.fields.map((f) =>
        f.id === action.payload.id ? { ...f, ...action.payload.updates } : f
      );
      return {
        past: [...past, present],
        present: { ...present, fields: updatedFields },
        future: [],
      };
    }

    case "UPDATE_VALUE": {
      const updatedErrors = { ...present.errors };
      delete updatedErrors[action.payload.id];
      return {
        ...state,
        present: {
          ...present,
          values: { ...present.values, [action.payload.id]: action.payload.value },
          errors: updatedErrors,
        },
      };
    }

    case "SET_ERRORS": {
      return {
        ...state,
        present: { ...present, errors: action.payload },
      };
    }

    case "RESET_FORM": {
      return {
        ...state,
        present: { ...present, values: {}, errors: {} },
      };
    }

    case "UNDO": {
      if (past.length === 0) return state;
      const previous = past[past.length - 1];
      const newPast = past.slice(0, past.length - 1);
      return {
        past: newPast,
        present: previous,
        future: [present, ...future],
      };
    }

    case "REDO": {
      if (future.length === 0) return state;
      const next = future[0];
      const newFuture = future.slice(1);
      return {
        past: [...past, present],
        present: next,
        future: newFuture,
      };
    }

    default:
      return state;
  }
}

export function FormProvider({ children, reducer = defaultFormReducer }) {
  const [state, dispatch] = useReducer(reducer, initialFormState);
  const { past, present, future } = state;

  const addField = () => dispatch({ type: "ADD_FIELD" });
  const removeField = (id) => dispatch({ type: "REMOVE_FIELD", payload: id });
  const updateField = (id, updates) => dispatch({ type: "UPDATE_FIELD", payload: { id, updates } });
  const updateValue = (id, value) => dispatch({ type: "UPDATE_VALUE", payload: { id, value } });
  const resetForm = () => dispatch({ type: "RESET_FORM" });
  const undo = () => dispatch({ type: "UNDO" });
  const redo = () => dispatch({ type: "REDO" });

  const validateForm = () => {
    const errors = {};
    present.fields.forEach((field) => {
      const val = present.values[field.id] ?? "";
      if (field.required && !String(val).trim()) {
        errors[field.id] = "Поле обязательно для заполнения";
      } else if (field.type === "email" && val && !validateEmail(val)) {
        errors[field.id] = "Некорректный формат email";
      } else if (field.type === "number" && val && Number.isNaN(Number(val))) {
        errors[field.id] = "Значение должно быть числом";
      }
    });
    dispatch({ type: "SET_ERRORS", payload: errors });
    return Object.keys(errors).length === 0;
  };

  return (
    <FormContext.Provider
      value={{
        fields: present.fields,
        values: present.values,
        errors: present.errors,
        canUndo: past.length > 0,
        canRedo: future.length > 0,
        addField,
        removeField,
        updateField,
        updateValue,
        resetForm,
        validateForm,
        undo,
        redo,
      }}
    >
      {children}
    </FormContext.Provider>
  );
}

export function useFormBuilder() {
  return useContext(FormContext);
}
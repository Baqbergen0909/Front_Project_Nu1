import { createContext, useContext, useState } from "react";
import { useFetch } from "../hooks/useFetch";

const TabsContext = createContext();

export function Tabs({ children, defaultIndex = 0 }) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  return (
    <TabsContext.Provider value={{ activeIndex, setActiveIndex }}>
      <div>{children}</div>
    </TabsContext.Provider>
  );
}

Tabs.List = function TabsList({ children }) {
  return (
    <div style={{ display: "flex", gap: "8px", borderBottom: "1px solid rgba(150,150,150,0.3)", marginBottom: "16px" }}>
      {children}
    </div>
  );
};

Tabs.Tab = function TabsTab({ index, children }) {
  const { activeIndex, setActiveIndex } = useContext(TabsContext);
  const isActive = activeIndex === index;
  return (
    <button
      type="button"
      onClick={() => setActiveIndex(index)}
      style={{
        padding: "10px 16px",
        background: "none",
        border: "none",
        borderBottom: isActive ? "2px solid #e50914" : "2px solid transparent",
        color: isActive ? "#e50914" : "inherit",
        fontWeight: "600",
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
};

Tabs.Panel = function TabsPanel({ index, children }) {
  const { activeIndex } = useContext(TabsContext);
  if (activeIndex !== index) return null;
  return <div>{children}</div>;
};

const ToggleContext = createContext();

export function Toggle({ children }) {
  const [on, setOn] = useState(false);
  const toggle = () => setOn((prev) => !prev);
  return (
    <ToggleContext.Provider value={{ on, toggle }}>
      <div>{children}</div>
    </ToggleContext.Provider>
  );
}

Toggle.Button = function ToggleButton({ children = "Показать / Скрыть" }) {
  const { toggle } = useContext(ToggleContext);
  return (
    <button
      type="button"
      onClick={toggle}
      style={{ padding: "8px 14px", borderRadius: "8px", border: "1px solid rgba(150,150,150,0.4)", background: "transparent", color: "inherit", cursor: "pointer" }}
    >
      {children}
    </button>
  );
};

Toggle.Content = function ToggleContent({ children }) {
  const { on } = useContext(ToggleContext);
  return on ? <div style={{ marginTop: "10px" }}>{children}</div> : null;
};

const AccordionContext = createContext();

export function Accordion({ children, allowMultiple = false }) {
  const [openItems, setOpenItems] = useState([]);

  const toggleItem = (id) => {
    setOpenItems((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <AccordionContext.Provider value={{ openItems, toggleItem }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>{children}</div>
    </AccordionContext.Provider>
  );
}

Accordion.Item = function AccordionItem({ id, title, children }) {
  const { openItems, toggleItem } = useContext(AccordionContext);
  const isOpen = openItems.includes(id);
  return (
    <div style={{ border: "1px solid rgba(150,150,150,0.3)", borderRadius: "8px", overflow: "hidden" }}>
      <button
        type="button"
        onClick={() => toggleItem(id)}
        style={{
          width: "100%",
          padding: "12px 16px",
          background: "rgba(150,150,150,0.08)",
          border: "none",
          color: "inherit",
          textAlign: "left",
          fontWeight: "600",
          cursor: "pointer",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>{title}</span>
        <span>{isOpen ? "▲" : "▼"}</span>
      </button>
      {isOpen && <div style={{ padding: "12px 16px" }}>{children}</div>}
    </div>
  );
};

export function DataLoader({ loadData, children }) {
  const { data, loading, error } = useFetch(loadData, [loadData]);
  return children(data, loading, error);
}

export function withLoading(WrappedComponent) {
  return function WithLoadingComponent({ isLoading, ...props }) {
    if (isLoading) {
      return <div style={{ padding: "20px", textAlign: "center" }}>Loading...</div>;
    }
    return <WrappedComponent {...props} />;
  };
}
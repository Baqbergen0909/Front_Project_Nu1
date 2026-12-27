import { useState, useMemo } from "react";
import { useActivity } from "../context/ActivityContext";
import { formatPrice } from "../utils/helpers";
import Card from "../components/Card";
import Button from "../components/Button";

function formatTime(iso) {
  if (!iso) return "нет данных";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "нет данных";
  return d.toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default function ActivityCenterPage() {
  const { events, report, recordEvent, clearEvents, recalculateReport } = useActivity();
  const [filterType, setFilterType] = useState("all");
  const [note, setNote] = useState("");

  const filteredEvents = useMemo(() => {
    if (filterType === "all") return events;
    return events.filter((e) => e.type === filterType);
  }, [events, filterType]);

  const handleAddFactNote = (e) => {
    e.preventDefault();
    const clean = note.trim();
    if (!clean) return;
    recordEvent("note", clean, { source: "manual_fact" });
    setNote("");
  };

  const handleExportJson = () => {
    const payload = {
      generatedAt: new Date().toISOString(),
      report,
      events,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `activity-report-${report.scope}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ maxWidth: "960px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <div>
          <h1 style={{ margin: 0 }}>Центр активности</h1>
          <div style={{ fontSize: "13px", opacity: 0.75, marginTop: "4px" }}>
            Профиль: <b>{report.accountLabel}</b> · Пересчитано: <b>{formatTime(report.lastRecalculatedAt)}</b>
          </div>
        </div>

        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <Button type="button" variant="secondary" onClick={recalculateReport}>
            Пересчитать сейчас
          </Button>
          <Button type="button" variant="secondary" onClick={handleExportJson}>
            Экспорт JSON
          </Button>
          <Button type="button" variant="secondary" onClick={clearEvents}>
            Очистить журнал
          </Button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "12px" }}>
        <Card title="Избранное">
          <div style={{ fontSize: "24px", fontWeight: 700 }}>{report.favoritesCount}</div>
          <div style={{ fontSize: "12px", opacity: 0.7 }}>фактических фильмов</div>
        </Card>

        <Card title="Корзина">
          <div style={{ fontSize: "24px", fontWeight: 700 }}>{report.cartTicketsCount}</div>
          <div style={{ fontSize: "12px", opacity: 0.7 }}>
            {report.cartPositionsCount} поз. · {formatPrice(report.cartTotal)}
          </div>
        </Card>

        <Card title="Заказы">
          <div style={{ fontSize: "24px", fontWeight: 700 }}>{report.ordersCount}</div>
          <div style={{ fontSize: "12px", opacity: 0.7 }}>
            {report.bookedTicketsCount} бил. · {formatPrice(report.ordersTotal)}
          </div>
        </Card>

        <Card title="События в журнале">
          <div style={{ fontSize: "24px", fontWeight: 700 }}>{report.eventsCount}</div>
          <div style={{ fontSize: "12px", opacity: 0.7 }}>
            последнее: {formatTime(report.lastEventAt)}
          </div>
        </Card>
      </div>

      <Card title="Зафиксировать факт вручную">
        <form onSubmit={handleAddFactNote} style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Например: проверил места на ночной сеанс в Esentai"
            style={{
              flex: "1 1 280px",
              padding: "10px 12px",
              borderRadius: "8px",
              border: "1px solid rgba(150,150,150,0.35)",
              background: "transparent",
              color: "inherit",
            }}
          />
          <Button type="submit">Добавить запись</Button>
        </form>
      </Card>

      <Card title="Журнал реальных действий">
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "14px" }}>
          {[
            ["all", "Все"],
            ["booking", "Бронирования"],
            ["checkout", "Оплаты"],
            ["cart", "Корзина"],
            ["auth", "Аккаунт"],
            ["note", "Заметки"],
          ].map(([key, label]) => (
            <Button
              key={key}
              type="button"
              variant={filterType === key ? "primary" : "secondary"}
              onClick={() => setFilterType(key)}
            >
              {label}
            </Button>
          ))}
        </div>

        {filteredEvents.length === 0 ? (
          <div style={{ opacity: 0.7, fontSize: "14px" }}>
            Зафиксированных событий по выбранному фильтру пока нет.
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {filteredEvents.map((ev) => (
              <div
                key={ev.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "12px",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid rgba(150,150,150,0.2)",
                  fontSize: "14px",
                }}
              >
                <div>
                  <span style={{ opacity: 0.65, marginRight: "8px", textTransform: "uppercase", fontSize: "11px" }}>
                    [{ev.type}]
                  </span>
                  <span>{ev.label}</span>
                </div>
                <span style={{ opacity: 0.65, fontSize: "12px", whiteSpace: "nowrap" }}>
                  {formatTime(ev.timestamp)}
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
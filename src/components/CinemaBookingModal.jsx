import { useState, useEffect, useMemo } from "react";
import { formatPrice } from "../utils/helpers";
import Button from "./Button";

export const ALMATY_CINEMAS = [
  { id: "chaplin-mega-alma-ata", name: "Chaplin MEGA Alma-Ata", address: "ул. Розыбакиева, 247А", multiplier: 1.0 },
  { id: "chaplin-mega-park", name: "Chaplin MEGA Park", address: "ул. Макатаева, 127", multiplier: 1.0 },
  { id: "kinopark-esental-imax", name: "Kinopark 11 (Esentai) IMAX", address: "пр. Аль-Фараби, 77/8", multiplier: 1.2 },
  { id: "kinoforum-15", name: "Kinoforum 15 (ТРЦ Forum)", address: "ул. Сейфуллина, 617", multiplier: 1.05 },
  { id: "cinemax-dostyk", name: "Cinemax Dostyk Multiplex", address: "мкр. Самал-2, 111", multiplier: 1.1 },
  { id: "arman-3d", name: "Арман 3D", address: "пр. Достык, 104", multiplier: 0.95 },
];

export const SHOWTIME_SLOTS = [
  { time: "11:30", label: "Утро", basePrice: 1500 },
  { time: "14:40", label: "День", basePrice: 2000 },
  { time: "18:15", label: "Вечер", basePrice: 2600 },
  { time: "21:20", label: "Прайм", basePrice: 3000 },
  { time: "00:30", label: "Ночной (после 00:00)", basePrice: 3800 },
  { time: "01:45", label: "Ночной VIP (после 00:00)", basePrice: 4200 },
];

const ROWS = ["A", "B", "C", "D", "E"];
const COLS = [1, 2, 3, 4, 5, 6, 7, 8];

export function getAvailableCinemasForMovie(movie) {
  const seed = Number(movie?.id) || 1;
  return ALMATY_CINEMAS.filter((_, idx) => (idx + seed) % 4 !== 0);
}

export function getAvailableSlotsForCinema(movie, cinema) {
  const seed = (Number(movie?.id) || 1) + cinema.id.length;
  return SHOWTIME_SLOTS.filter((_, idx) => (idx + seed) % 5 !== 0).map((slot) => ({
    ...slot,
    price: Math.round((slot.basePrice * cinema.multiplier) / 100) * 100,
  }));
}

export default function CinemaBookingModal({ isOpen, movie, onClose, onBook }) {
  const cinemas = useMemo(() => getAvailableCinemasForMovie(movie), [movie]);
  const [selectedCinemaId, setSelectedCinemaId] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen || !movie) return;
    const firstCinema = cinemas[0] || ALMATY_CINEMAS[0];
    const slots = getAvailableSlotsForCinema(movie, firstCinema);
    setSelectedCinemaId(firstCinema.id);
    setSelectedTime(slots[0]?.time || SHOWTIME_SLOTS[0].time);
    setSelectedSeats([]);
    setError("");
  }, [isOpen, movie, cinemas]);

  if (!isOpen || !movie) return null;

  const activeCinema =
    cinemas.find((c) => c.id === selectedCinemaId) || cinemas[0] || ALMATY_CINEMAS[0];
  const slots = getAvailableSlotsForCinema(movie, activeCinema);
  const activeSlot = slots.find((s) => s.time === selectedTime) || slots[0];
  const ticketPrice = activeSlot?.price || 2000;
  const totalPrice = ticketPrice * selectedSeats.length;

  const handleSelectCinema = (cinema) => {
    setSelectedCinemaId(cinema.id);
    const nextSlots = getAvailableSlotsForCinema(movie, cinema);
    if (!nextSlots.some((s) => s.time === selectedTime)) {
      setSelectedTime(nextSlots[0]?.time || "");
    }
    setSelectedSeats([]);
    setError("");
  };

  const toggleSeat = (seatCode) => {
    setError("");
    setSelectedSeats((prev) =>
      prev.includes(seatCode) ? prev.filter((s) => s !== seatCode) : [...prev, seatCode]
    );
  };

  const handleConfirmBooking = () => {
    if (selectedSeats.length === 0) {
      setError("Выберите хотя бы одно место в зале");
      return;
    }

    const sortedSeats = [...selectedSeats].sort();
    onBook({
      movie,
      cinema: activeCinema,
      time: activeSlot.time,
      timeLabel: activeSlot.label,
      seats: sortedSeats,
      unitPrice: ticketPrice,
      totalPrice,
    });
    onClose();
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0, 0, 0, 0.78)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        zIndex: 1000,
        overflowY: "auto",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "620px",
          maxHeight: "92vh",
          overflowY: "auto",
          background: "#181822",
          color: "#ffffff",
          borderRadius: "14px",
          border: "1px solid rgba(255,255,255,0.14)",
          padding: "22px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.55)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
          <div>
            <h3 style={{ margin: 0, fontSize: "20px" }}>{movie.title}</h3>
            <p style={{ margin: "4px 0 0", fontSize: "13px", opacity: 0.75 }}>
              Выберите кинотеатр в Алматы, время сеанса и места
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: "transparent",
              border: "none",
              color: "#fff",
              fontSize: "20px",
              cursor: "pointer",
              lineHeight: 1,
            }}
          >
            ✕
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <div style={{ fontSize: "13px", fontWeight: 600, opacity: 0.85 }}>
            Доступные кинотеатры (Алматы)
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "8px" }}>
            {cinemas.map((cinema) => {
              const active = cinema.id === activeCinema.id;
              return (
                <button
                  key={cinema.id}
                  type="button"
                  onClick={() => handleSelectCinema(cinema)}
                  style={{
                    textAlign: "left",
                    padding: "10px 12px",
                    borderRadius: "10px",
                    border: active ? "1.5px solid #e50914" : "1px solid rgba(255,255,255,0.14)",
                    background: active ? "rgba(229,9,20,0.18)" : "rgba(255,255,255,0.04)",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: "13px" }}>{cinema.name}</div>
                  <div style={{ fontSize: "11px", opacity: 0.7, marginTop: "2px" }}>{cinema.address}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <div style={{ fontSize: "13px", fontWeight: 600, opacity: 0.85 }}>
            Время сеанса и цена за 1 место
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "8px" }}>
            {slots.map((slot) => {
              const active = slot.time === activeSlot?.time;
              const isNight = slot.time.startsWith("00:") || slot.time.startsWith("01:");
              return (
                <button
                  key={slot.time}
                  type="button"
                  onClick={() => {
                    setSelectedTime(slot.time);
                    setSelectedSeats([]);
                    setError("");
                  }}
                  style={{
                    textAlign: "left",
                    padding: "9px 12px",
                    borderRadius: "10px",
                    border: active ? "1.5px solid #e50914" : "1px solid rgba(255,255,255,0.15)",
                    background: active ? "#e50914" : "rgba(255,255,255,0.05)",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: "14px" }}>
                    <span>{slot.time}</span>
                    <span>{formatPrice(slot.price)}</span>
                  </div>
                  <div style={{ fontSize: "11px", opacity: active ? 0.95 : 0.7, marginTop: "2px" }}>
                    {isNight ? "🌙 Ночной тариф" : slot.label}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
            <span style={{ fontWeight: 600, opacity: 0.85 }}>Выбор мест в зале</span>
            <span style={{ opacity: 0.75 }}>
              Выбрано: {selectedSeats.length > 0 ? [...selectedSeats].sort().join(", ") : "нет"}
            </span>
          </div>

          <div
            style={{
              padding: "12px",
              borderRadius: "10px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.1)",
              display: "flex",
              flexDirection: "column",
              gap: "6px",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: "80%",
                textAlign: "center",
                fontSize: "11px",
                letterSpacing: "2px",
                padding: "4px",
                marginBottom: "6px",
                borderBottom: "2px solid #e50914",
                opacity: 0.7,
              }}
            >
              ЭКРАН
            </div>

            {ROWS.map((row) => (
              <div key={row} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "16px", fontSize: "12px", opacity: 0.65 }}>{row}</span>
                {COLS.map((col) => {
                  const seatCode = `${row}${col}`;
                  const isTaken = ((Number(movie.id) || 1) + row.charCodeAt(0) + col + activeSlot.time.length) % 11 === 0;
                  const isSelected = selectedSeats.includes(seatCode);

                  return (
                    <button
                      key={seatCode}
                      type="button"
                      disabled={isTaken}
                      onClick={() => toggleSeat(seatCode)}
                      title={isTaken ? "Место занято" : `Ряд ${row}, место ${col} (${formatPrice(ticketPrice)})`}
                      style={{
                        width: "30px",
                        height: "28px",
                        borderRadius: "6px",
                        border: isSelected ? "1px solid #fff" : "1px solid rgba(255,255,255,0.2)",
                        background: isTaken
                          ? "rgba(255,255,255,0.08)"
                          : isSelected
                          ? "#e50914"
                          : "rgba(40,167,69,0.25)",
                        color: isTaken ? "rgba(255,255,255,0.3)" : "#fff",
                        fontSize: "11px",
                        fontWeight: 600,
                        cursor: isTaken ? "not-allowed" : "pointer",
                      }}
                    >
                      {col}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {error && <div style={{ color: "#ff6b6b", fontSize: "13px" }}>{error}</div>}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
            paddingTop: "10px",
            borderTop: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <div style={{ fontSize: "14px" }}>
            Итого: <strong style={{ color: "#e50914", fontSize: "17px" }}>{formatPrice(totalPrice)}</strong>
            {selectedSeats.length > 0 && (
              <span style={{ opacity: 0.75, marginLeft: "6px" }}>
                ({selectedSeats.length} × {formatPrice(ticketPrice)})
              </span>
            )}
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <Button type="button" variant="secondary" onClick={onClose}>
              Отмена
            </Button>
            <Button type="button" onClick={handleConfirmBooking}>
              Забронировать и в корзину
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
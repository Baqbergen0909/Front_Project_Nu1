import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { formatPrice } from "../utils/helpers";
import Button from "../components/Button";
import Card from "../components/Card";
import EmptyState from "../components/EmptyState";

export default function CartPage() {
  const { items, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();
  const { addOrder } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!items || items.length === 0) return;

    if (typeof addOrder === "function") {
      addOrder({
        items,
        total: totalPrice,
        status: "Оплачено",
      });
    }

    clearCart();
    navigate("/profile/orders");
  };

  if (!items || items.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "40px 0" }}>
        <EmptyState message="Корзина пуста" />
        <Link to="/movies" style={{ textDecoration: "none", display: "inline-block", marginTop: "16px" }}>
          <Button type="button">Выбрать фильм и сеанс</Button>
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "820px", margin: "24px auto", display: "flex", flexDirection: "column", gap: "16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <h1 style={{ margin: 0 }}>Корзина билетов</h1>
        <Button type="button" variant="secondary" onClick={clearCart}>
          Очистить
        </Button>
      </div>

      {items.map((item) => (
        <Card key={item.id} title={item.title}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
            <div style={{ fontSize: "14px" }}>
              <div>Цена за место: <b>{formatPrice(item.price)}</b></div>
              <div>Сумма: <b>{formatPrice((Number(item.price) || 0) * (Number(item.quantity) || 0))}</b></div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Button
                type="button"
                variant="secondary"
                onClick={() => updateQuantity(item.id, (Number(item.quantity) || 1) - 1)}
              >
                -
              </Button>
              <span style={{ minWidth: "24px", textAlign: "center", fontWeight: 700 }}>
                {item.quantity}
              </span>
              <Button
                type="button"
                variant="secondary"
                onClick={() => updateQuantity(item.id, (Number(item.quantity) || 1) + 1)}
              >
                +
              </Button>
              <Button type="button" variant="secondary" onClick={() => removeFromCart(item.id)}>
                Удалить
              </Button>
            </div>
          </div>
        </Card>
      ))}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 20px",
          borderRadius: "12px",
          border: "1px solid rgba(150,150,150,0.25)",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div style={{ fontSize: "18px", fontWeight: 700 }}>
          Итого: <span style={{ color: "#e50914" }}>{formatPrice(totalPrice)}</span>
        </div>
        <Button type="button" onClick={handleCheckout}>
          Оформить заказ
        </Button>
      </div>
    </div>
  );
}
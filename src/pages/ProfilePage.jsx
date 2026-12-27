import { useRef, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { formatPrice } from "../utils/helpers";
import Card from "../components/Card";
import Input from "../components/Input";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";

export function ProfileLayout() {
  const { user, logout } = useAuth();

  const tabStyle = ({ isActive }) => ({
    padding: "10px 16px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "600",
    background: isActive ? "#e50914" : "transparent",
    color: isActive ? "#fff" : "inherit",
    border: isActive ? "none" : "1px solid rgba(150,150,150,0.3)",
  });

  return (
    <div style={{ maxWidth: "850px", margin: "20px auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <h2>Личный кабинет ({user?.login || user?.name})</h2>
        <Button variant="secondary" onClick={logout}>
          Выйти из аккаунта
        </Button>
      </div>

      <nav style={{ display: "flex", gap: "10px", marginBottom: "24px", flexWrap: "wrap" }}>
        <NavLink to="/profile" end style={tabStyle}>
          Профиль
        </NavLink>
        <NavLink to="/profile/orders" style={tabStyle}>
          Мои билеты / Заказы
        </NavLink>
        <NavLink to="/profile/settings" style={tabStyle}>
          Настройки
        </NavLink>
      </nav>

      <Outlet />
    </div>
  );
}

export function ProfileOverview() {
  const { user, updateAvatar } = useAuth();
  const fileInputRef = useRef(null);
  const [avatarError, setAvatarError] = useState("");

  const loginLabel = String(user?.login || user?.name || "User").trim();
  const initial = loginLabel.charAt(0).toUpperCase() || "U";

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setAvatarError("Выберите изображение (PNG, JPG, WEBP)");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setAvatarError("Размер файла не должен превышать 2 МБ");
      return;
    }

    setAvatarError("");
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof updateAvatar === "function") {
        updateAvatar(String(reader.result || ""));
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  return (
    <Card title="Информация о пользователе">
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", fontSize: "15px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "18px", flexWrap: "wrap" }}>
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt={loginLabel}
              style={{
                width: "84px",
                height: "84px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #e50914",
              }}
            />
          ) : (
            <div
              style={{
                width: "84px",
                height: "84px",
                borderRadius: "50%",
                background: "#e50914",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: "34px",
                flexShrink: 0,
              }}
            >
              {initial}
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: "none" }}
              />
              <Button type="button" onClick={() => fileInputRef.current?.click()}>
                Изменить
              </Button>
              {user?.avatar && typeof updateAvatar === "function" && (
                <Button type="button" variant="secondary" onClick={() => updateAvatar("")}>
                  Убрать фото
                </Button>
              )}
            </div>
            {avatarError && (
              <div style={{ color: "#ff6b6b", fontSize: "13px" }}>{avatarError}</div>
            )}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <p style={{ margin: 0 }}>
            <b>Логин:</b> {loginLabel}
          </p>
          <p style={{ margin: 0 }}>
            <b>Имя:</b> {user?.name}
          </p>
          <p style={{ margin: 0 }}>
            <b>Email:</b> {user?.email}
          </p>
          {user?.role && (
            <p style={{ margin: 0 }}>
              <b>Статус:</b> {user.role}
            </p>
          )}
          {user?.country && (
            <p style={{ margin: 0 }}>
              <b>Страна:</b> {user.country}
            </p>
          )}
          {user?.city && (
            <p style={{ margin: 0 }}>
              <b>Город:</b> {user.city}
            </p>
          )}
          {user?.skills?.length > 0 && (
            <p style={{ margin: 0 }}>
              <b>Навыки:</b> {user.skills.join(", ")}
            </p>
          )}
        </div>
      </div>
    </Card>
  );
}

export function ProfileOrders() {
  const { orders } = useAuth();

  if (!orders || orders.length === 0) {
    return <EmptyState message="У вас пока нет купленных билетов" />;
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      {orders.map((order) => (
        <Card key={order.id} title={`Заказ #${order.id} от ${order.date}`}>
          {order.items.map((item) => (
            <p key={item.id} style={{ margin: "4px 0" }}>
              {item.title} — {item.quantity} шт. × {formatPrice(item.price)}
            </p>
          ))}
          <p style={{ marginTop: "10px", fontWeight: "bold", color: "#e50914" }}>
            Итого: {formatPrice(order.total)} ({order.status})
          </p>
        </Card>
      ))}
    </div>
  );
}

export function ProfileSettings() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [city, setCity] = useState(user?.city || "");
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    updateProfile({ name, city });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <Card title="Настройки профиля">
      <form
        onSubmit={handleSave}
        style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "400px" }}
      >
        <Input label="Имя" value={name} onChange={setName} />
        <Input label="Город" value={city} onChange={setCity} />
        <Button type="submit">Сохранить изменения</Button>
        {saved && <span style={{ color: "#28a745", fontSize: "14px" }}>Данные обновлены</span>}
      </form>
    </Card>
  );
}

export default ProfileOverview;
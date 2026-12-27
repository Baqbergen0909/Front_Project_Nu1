import { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Container from "./Container";
import Logo from "./Logo";
import Navigation from "./Navigation";
import UserProfile from "./UserProfile";
import Footer from "./Footer";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function MainLayout({ onOpenAuth }) {
  const { isDarkMode, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();
  const { totalCount } = useCart();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  const logoUrl = "https://img.znaete.net/uploads/1724851193.jpg";

  const handleOpenAuth = (mode) => {
    if (typeof onOpenAuth === "function") {
      onOpenAuth(mode);
      return;
    }
    navigate(mode === "register" ? "/register" : "/login");
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const themeStyles = {
    backgroundColor: isDarkMode ? "#121218" : "#ffffff",
    color: isDarkMode ? "#ffffff" : "#1a1a24",
    minHeight: "100vh",
    fontFamily: "'Segoe UI', Roboto, sans-serif",
    display: "flex",
    flexDirection: "column",
    transition: "background-color 0.3s ease, color 0.3s ease"
  };

  const borderColor = isDarkMode ? "#282836" : "#e0e0ed";

  return (
    <div style={themeStyles}>
      <Container maxWidth="1280px">
        <header style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center", 
          padding: "20px 0", 
          borderBottom: `1px solid ${borderColor}`,
          gap: "20px",
          flexWrap: "wrap"
        }}>
          <Logo src={logoUrl} altText="Cinema Logo" width={50} height={50} />
          <Navigation />
          
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <button
              type="button"
              onClick={() => navigate("/cart")}
              style={{
                position: "relative",
                padding: "8px 16px",
                borderRadius: "20px",
                border: `1px solid ${borderColor}`,
                background: isDarkMode ? "rgba(255,255,255,0.05)" : "#f0f0f5",
                color: isDarkMode ? "#ffffff" : "#1a1a24",
                cursor: "pointer",
                fontSize: "14px",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontWeight: "600"
              }}
            >
              🛒 Корзина
              {totalCount > 0 && (
                <span style={{ backgroundColor: "#e50914", color: "#fff", borderRadius: "50%", padding: "2px 7px", fontSize: "11px", fontWeight: "bold" }}>
                  {totalCount}
                </span>
              )}
            </button>

            <button 
              type="button"
              onClick={toggleTheme} 
              style={{ 
                padding: "8px 16px", 
                borderRadius: "20px", 
                border: `1px solid ${borderColor}`, 
                background: isDarkMode ? "rgba(255,255,255,0.05)" : "#f0f0f5", 
                color: isDarkMode ? "#ffffff" : "#1a1a24", 
                cursor: "pointer", 
                fontSize: "14px",
                fontWeight: "600"
              }}
            >
              {isDarkMode ? "☀️ Светлая" : "🌙 Тёмная"}
            </button>

            {isAuthenticated ? (
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <UserProfile user={user} />
                <button 
                  type="button"
                  onClick={handleLogout} 
                  style={{ 
                    background: "transparent", 
                    border: `1px solid ${borderColor}`, 
                    color: isDarkMode ? "#ffffff" : "#1a1a24", 
                    borderRadius: "8px", 
                    padding: "8px 14px", 
                    cursor: "pointer", 
                    fontSize: "13px" 
                  }}
                >
                  Выйти
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  type="button"
                  onClick={() => handleOpenAuth("login")}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "20px",
                    border: isDarkMode ? "1px solid #ffffff" : "1px solid #1a1a24",
                    background: "transparent",
                    color: isDarkMode ? "#ffffff" : "#1a1a24",
                    fontWeight: "bold",
                    cursor: "pointer",
                    fontSize: "14px"
                  }}
                >
                  Войти
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenAuth("register")}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "20px",
                    border: "none",
                    background: "#e50914",
                    color: "#ffffff",
                    fontWeight: "bold",
                    cursor: "pointer",
                    fontSize: "14px"
                  }}
                >
                  Зарегистрироваться
                </button>
              </div>
            )}
          </div>
        </header>

        <main style={{ flexGrow: 1, padding: "30px 0" }}>
          <Outlet />
        </main>
      </Container>

      <Footer 
        logoUrl={logoUrl}
        copyrightText="©2026 CinemaApp. Все права защищены." 
        columns={[
          { title: "Навигация", links: [{ label: "Главная", url: "/" }, { label: "Фильмы", url: "/movies" }] },
          { title: "Поддержка", links: [{ label: "О нас", url: "/about" }, { label: "Контакты", url: "/contacts" }] }
        ]}
        socialLinks={[{ platform: "Telegram", url: "#" }, { platform: "YouTube", url: "#" }]} 
      />
    </div>
  );
}
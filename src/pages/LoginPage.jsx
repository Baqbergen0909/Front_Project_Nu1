import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { validateEmail } from "../utils/helpers";
import Input from "../components/Input";
import Button from "../components/Button";
import Card from "../components/Card";

const USERS_STORAGE_KEY = "cinema_registered_users_v1";

function getStoredUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveStoredUsers(users) {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch {
    // ignore storage errors
  }
}

function getLoginKey(user) {
  return String(user?.login || user?.username || user?.name || "")
    .trim()
    .toLowerCase();
}

export default function LoginPage() {
  const { login, user: authUser } = useAuth();
  const navigate = useNavigate();

  const [loginValue, setLoginValue] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState({});

  const [showReset, setShowReset] = useState(false);
  const [resetLogin, setResetLogin] = useState("");
  const [resetEmail, setResetEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [resetErrors, setResetErrors] = useState({});
  const [resetSuccess, setResetSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    const cleanLogin = loginValue.trim().toLowerCase();
    if (!cleanLogin) {
      newErrors.login = "Введите логин";
    }
    if (!password) {
      newErrors.password = "Введите пароль";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const users = getStoredUsers();
    const matchedUser = users.find((u) => getLoginKey(u) === cleanLogin);

    const isDemoFallback =
      users.length === 0 && cleanLogin === "admin" && password === "123456";

    if (!matchedUser && !isDemoFallback) {
      setErrors({ login: "Аккаунт с таким логином не найден. Зарегистрируйтесь." });
      return;
    }

    if (matchedUser && matchedUser.password && matchedUser.password !== password) {
      setErrors({ password: "Неверный пароль" });
      return;
    }

    const resolvedLogin = matchedUser
      ? matchedUser.login || matchedUser.name || loginValue.trim()
      : "admin";

    const sessionUser = matchedUser
      ? {
          ...(authUser && typeof authUser === "object" ? authUser : {}),
          ...matchedUser,
          login: resolvedLogin,
          name: resolvedLogin,
        }
      : {
          ...(authUser && typeof authUser === "object" ? authUser : {}),
          login: "admin",
          name: "admin",
          email: "admin@cinema.kz",
        };

    if (remember) {
      localStorage.setItem("cinema_remembered_login", resolvedLogin);
    } else {
      localStorage.removeItem("cinema_remembered_login");
    }

    try {
      if (typeof login === "function") {
        const maybePromise = login(sessionUser);
        if (maybePromise && typeof maybePromise.catch === "function") {
          maybePromise.catch(() => {});
        }
      }
    } catch {
      // fallback below still persists session
    }

    try {
      localStorage.setItem("cinema_auth_user", JSON.stringify(sessionUser));
      localStorage.setItem("user", JSON.stringify(sessionUser));
      localStorage.setItem("authUser", JSON.stringify(sessionUser));
      localStorage.setItem("isAuthenticated", "true");
    } catch {
      // ignore storage errors
    }

    navigate("/profile", { replace: true });
  };

  const handleReset = () => {
    setLoginValue("");
    setPassword("");
    setRemember(false);
    setErrors({});
  };

  const handleResetPasswordSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    setResetSuccess("");

    const cleanLogin = resetLogin.trim().toLowerCase();
    const cleanEmail = resetEmail.trim().toLowerCase();

    if (!cleanLogin) {
      nextErrors.login = "Введите логин";
    }
    if (!cleanEmail || !validateEmail(cleanEmail)) {
      nextErrors.email = "Введите корректный email";
    }
    if (newPassword.length < 6) {
      nextErrors.newPassword = "Минимум 6 символов";
    }
    if (newPassword !== confirmPassword) {
      nextErrors.confirmPassword = "Пароли не совпадают";
    }

    if (Object.keys(nextErrors).length > 0) {
      setResetErrors(nextErrors);
      return;
    }

    const users = getStoredUsers();
    const targetIndex = users.findIndex((u) => getLoginKey(u) === cleanLogin);

    if (targetIndex === -1) {
      setResetErrors({ login: "Аккаунт с таким логином не найден" });
      return;
    }

    const storedEmail = String(users[targetIndex].email || "").trim().toLowerCase();
    if (!storedEmail || storedEmail !== cleanEmail) {
      setResetErrors({ email: "Email не совпадает с привязанным к этому логину" });
      return;
    }

    const updatedUsers = users.map((u, idx) =>
      idx === targetIndex ? { ...u, password: newPassword } : u
    );
    saveStoredUsers(updatedUsers);

    setLoginValue(users[targetIndex].login || resetLogin.trim());
    setPassword("");
    setResetErrors({});
    setResetSuccess("Код (пароль) обновлён. Теперь войдите с новым паролем.");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div style={{ maxWidth: "440px", margin: "40px auto" }}>
      <Card title="Вход в CinemaApp" size="large">
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <Input
            label="Логин"
            type="text"
            value={loginValue}
            onChange={(val) => {
              setLoginValue(val);
              if (errors.login) setErrors((prev) => ({ ...prev, login: "" }));
            }}
            error={errors.login}
            placeholder="cinema_viewer"
          />

          <Input
            label="Пароль"
            type="password"
            value={password}
            onChange={(val) => {
              setPassword(val);
              if (errors.password) setErrors((prev) => ({ ...prev, password: "" }));
            }}
            error={errors.password}
            placeholder="••••••"
          />

          <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px" }}>
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            Запомнить меня
          </label>

          <div style={{ display: "flex", gap: "10px" }}>
            <Button type="submit" style={{ flex: 1 }}>
              Войти
            </Button>
            <Button variant="secondary" onClick={handleReset}>
              Сбросить
            </Button>
          </div>
        </form>

        <div style={{ marginTop: "14px", textAlign: "center" }}>
          <button
            type="button"
            onClick={() => {
              setShowReset((prev) => !prev);
              setResetLogin(loginValue);
              setResetErrors({});
              setResetSuccess("");
            }}
            style={{
              background: "transparent",
              border: "none",
              color: "#e50914",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: 600,
              textDecoration: "underline",
            }}
          >
            {showReset ? "Скрыть восстановление пароля" : "Забыли код / пароль?"}
          </button>
        </div>

        {showReset && (
          <form
            onSubmit={handleResetPasswordSubmit}
            style={{
              marginTop: "16px",
              paddingTop: "16px",
              borderTop: "1px solid rgba(150,150,150,0.25)",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <Input
              label="Логин аккаунта"
              type="text"
              value={resetLogin}
              onChange={(val) => {
                setResetLogin(val);
                if (resetErrors.login) setResetErrors((prev) => ({ ...prev, login: "" }));
              }}
              error={resetErrors.login}
              placeholder="cinema_viewer"
            />

            <Input
              label="Подтверждающий email"
              type="email"
              value={resetEmail}
              onChange={(val) => {
                setResetEmail(val);
                if (resetErrors.email) setResetErrors((prev) => ({ ...prev, email: "" }));
              }}
              error={resetErrors.email}
              placeholder="confirm@cinema.kz"
            />

            <Input
              label="Новый пароль"
              type="password"
              value={newPassword}
              onChange={(val) => {
                setNewPassword(val);
                if (resetErrors.newPassword) setResetErrors((prev) => ({ ...prev, newPassword: "" }));
              }}
              error={resetErrors.newPassword}
              placeholder="••••••"
            />

            <Input
              label="Повторите новый пароль"
              type="password"
              value={confirmPassword}
              onChange={(val) => {
                setConfirmPassword(val);
                if (resetErrors.confirmPassword)
                  setResetErrors((prev) => ({ ...prev, confirmPassword: "" }));
              }}
              error={resetErrors.confirmPassword}
              placeholder="••••••"
            />

            <Button type="submit">Сбросить пароль</Button>

            {resetSuccess && (
              <div
                style={{
                  padding: "10px 12px",
                  borderRadius: "8px",
                  background: "rgba(40,167,69,0.18)",
                  color: "#7ef29d",
                  fontSize: "13px",
                }}
              >
                {resetSuccess}
              </div>
            )}
          </form>
        )}

        <p style={{ marginTop: "16px", fontSize: "14px", textAlign: "center" }}>
          Нет аккаунта?{" "}
          <Link to="/register" style={{ color: "#e50914", fontWeight: 600 }}>
            Зарегистрироваться
          </Link>
        </p>
      </Card>
    </div>
  );
}
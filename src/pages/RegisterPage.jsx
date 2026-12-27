import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { validateEmail } from "../utils/helpers";
import Input from "../components/Input";
import Button from "../components/Button";
import Card from "../components/Card";

const USERS_STORAGE_KEY = "cinema_registered_users_v1";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [login, setLogin] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [country, setCountry] = useState("Казахстан");
  const [gender, setGender] = useState("male");
  const [skills, setSkills] = useState([]);
  const [about, setAbout] = useState("");
  const [errors, setErrors] = useState({});
  const [submittedUser, setSubmittedUser] = useState(null);

  const availableSkills = ["IMAX", "4K", "Оригинал", "Семейное"];

  const toggleSkill = (skill) => {
    setSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    const cleanLogin = login.trim();
    if (cleanLogin.length < 3) {
      newErrors.login = "Логин должен быть не короче 3 символов";
    } else if (!/^[a-zA-Z0-9._-]+$/.test(cleanLogin)) {
      newErrors.login = "Логин: латиница, цифры, точки, _ и -";
    }

    if (!email.trim() || !validateEmail(email)) {
      newErrors.email = "Введите подтверждающий email";
    }

    if (password.length < 6) {
      newErrors.password = "Минимум 6 символов";
    }

    if (age && (Number(age) < 1 || Number(age) > 120)) {
      newErrors.age = "Укажите корректный возраст";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const profileData = {
      login: cleanLogin,
      name: cleanLogin,
      email: email.trim(),
      age: age ? Number(age) : null,
      country,
      gender,
      skills,
      about: about.trim(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || "[]");
      const list = Array.isArray(existing) ? existing : [];
      const withoutDup = list.filter(
        (u) => String(u.login || "").toLowerCase() !== cleanLogin.toLowerCase()
      );
      localStorage.setItem(
        USERS_STORAGE_KEY,
        JSON.stringify([...withoutDup, { ...profileData, password }])
      );
    } catch {
      // ignore storage errors
    }

    if (typeof register === "function") {
      register(profileData);
    }

    setSubmittedUser(profileData);
    navigate("/profile");
  };

  const handleReset = () => {
    setLogin("");
    setEmail("");
    setPassword("");
    setAge("");
    setCountry("Казахстан");
    setGender("male");
    setSkills([]);
    setAbout("");
    setErrors({});
    setSubmittedUser(null);
  };

  return (
    <div style={{ maxWidth: "520px", margin: "30px auto" }}>
      <Card title="Регистрация в CinemaApp" size="large">
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <Input
            label="Логин"
            type="text"
            value={login}
            onChange={(val) => {
              setLogin(val);
              if (errors.login) setErrors((prev) => ({ ...prev, login: "" }));
            }}
            error={errors.login}
            placeholder="cinema_viewer"
          />

          <Input
            label="Email для подтверждения"
            type="email"
            value={email}
            onChange={(val) => {
              setEmail(val);
              if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
            }}
            error={errors.email}
            placeholder="confirm@cinema.kz"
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

          <Input
            label="Возраст"
            type="number"
            value={age}
            onChange={(val) => {
              setAge(val);
              if (errors.age) setErrors((prev) => ({ ...prev, age: "" }));
            }}
            error={errors.age}
            placeholder="20"
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontWeight: 600, fontSize: "14px" }}>Страна</label>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              style={{
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid rgba(150,150,150,0.4)",
                background: "#1e1e2a",
                color: "#fff",
              }}
            >
              <option value="Казахстан">Казахстан</option>
              <option value="Россия">Россия</option>
              <option value="Другая">Другая</option>
            </select>
          </div>

          <div style={{ display: "flex", gap: "16px", fontSize: "14px" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <input
                type="radio"
                name="gender"
                value="male"
                checked={gender === "male"}
                onChange={(e) => setGender(e.target.value)}
              />
              Мужской
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <input
                type="radio"
                name="gender"
                value="female"
                checked={gender === "female"}
                onChange={(e) => setGender(e.target.value)}
              />
              Женский
            </label>
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", fontSize: "14px" }}>
            {availableSkills.map((skill) => (
              <label key={skill} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <input
                  type="checkbox"
                  checked={skills.includes(skill)}
                  onChange={() => toggleSkill(skill)}
                />
                {skill}
              </label>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontWeight: 600, fontSize: "14px" }}>О себе</label>
            <textarea
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              rows={3}
              placeholder="Любимые жанры..."
              style={{
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid rgba(150,150,150,0.4)",
                background: "transparent",
                color: "inherit",
              }}
            />
          </div>

          <div style={{ display: "flex", gap: "10px", marginTop: "6px" }}>
            <Button type="submit" style={{ flex: 1 }}>
              Зарегистрироваться
            </Button>
            <Button variant="secondary" onClick={handleReset}>
              Сбросить
            </Button>
          </div>
        </form>

        {submittedUser && (
          <pre
            style={{
              marginTop: "14px",
              padding: "10px",
              borderRadius: "8px",
              background: "rgba(40,167,69,0.15)",
              fontSize: "12px",
            }}
          >
            {JSON.stringify(submittedUser, null, 2)}
          </pre>
        )}

        <p style={{ marginTop: "16px", fontSize: "14px", textAlign: "center" }}>
          Уже есть аккаунт?{" "}
          <Link to="/login" style={{ color: "#e50914", fontWeight: 600 }}>
            Войти
          </Link>
        </p>
      </Card>
    </div>
  );
}
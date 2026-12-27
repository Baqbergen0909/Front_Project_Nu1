import { Link } from "react-router-dom";
import Button from "./Button";
import Logo from "./Logo";

function isInternalRoute(url) {
  return typeof url === "string" && url.startsWith("/") && !url.startsWith("//");
}

export default function Footer({ logoUrl, copyrightText, socialLinks = [], columns = [] }) {
  return (
    <footer
      style={{
        backgroundColor: "#0d0d11",
        borderTop: "1px solid #22222e",
        color: "#fff",
        paddingTop: "70px",
        paddingBottom: "40px",
        marginTop: "80px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
        <div
          style={{
            textAlign: "center",
            marginBottom: "60px",
            background: "linear-gradient(135deg, #181824 0%, #10101a 100%)",
            padding: "40px 20px",
            borderRadius: "16px",
            border: "1px solid #2a2a3a",
          }}
        >
          <h2 style={{ fontSize: "32px", marginBottom: "12px", fontWeight: "bold" }}>
            Начните смотреть фильмы прямо сейчас
          </h2>
          <p style={{ color: "#aaa", fontSize: "15px", marginBottom: "25px" }}>
            Тысячи фильмов и сериалов в Full HD и 4K без рекламы.
          </p>
          <div style={{ marginBottom: "20px" }}>
            <Button variant="primary" onClick={() => alert("Регистрация")}>
              Купить подписку
            </Button>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: "15px", fontSize: "20px", opacity: 0.8 }} />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "40px",
            flexWrap: "wrap",
            marginBottom: "50px",
          }}
        >
          <div style={{ maxWidth: "260px" }}>
            <Logo src={logoUrl} altText="Cinema Logo" width={140} height={40} />
            <p style={{ color: "#888899", fontSize: "14px", marginTop: "15px", lineHeight: "1.6" }}>
              Онлайн-кинотеатр нового поколения. Лучшие мировые кинопремьеры в высоком качестве.
            </p>
          </div>

          {columns.map((col, index) => (
            <div key={index}>
              <h4 style={{ fontSize: "16px", marginBottom: "15px", fontWeight: "bold", color: "#fff" }}>
                {col.title}
              </h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {col.links.map((link, lIndex) => {
                  const linkStyle = {
                    color: "#888899",
                    textDecoration: "none",
                    fontSize: "14px",
                    transition: "0.2s",
                  };

                  return (
                    <li key={lIndex} style={{ marginBottom: "10px" }}>
                      {isInternalRoute(link.url) ? (
                        <Link to={link.url} style={linkStyle}>
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={linkStyle}
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          <div style={{ maxWidth: "240px" }}>
            <h4 style={{ fontSize: "16px", marginBottom: "15px", fontWeight: "bold" }}>Премиум доступ</h4>
            <p style={{ color: "#888899", fontSize: "14px", marginBottom: "15px" }}>
              Смотрите эксклюзивные новинки без ограничений.
            </p>
            <Button variant="primary" onClick={() => alert("Оформление")}>
              Купить подписку
            </Button>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid #1f1f2e",
            paddingTop: "25px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "15px",
            fontSize: "13px",
            color: "#777788",
          }}
        >
          <div style={{ display: "flex", gap: "20px", alignItems: "center", flexWrap: "wrap" }}>
            <span>🌐 Русский</span>
            <Link to="/about" style={{ color: "#777788", textDecoration: "none" }}>
              Условия использования
            </Link>
            <Link to="/contacts" style={{ color: "#777788", textDecoration: "none" }}>
              Конфиденциальность
            </Link>
            <span>{copyrightText}</span>
          </div>

          <div style={{ display: "flex", gap: "15px" }}>
            {socialLinks.map((item) => (
              <a
                key={item.platform}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#aaa", textDecoration: "none", fontSize: "14px" }}
              >
                {item.platform}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
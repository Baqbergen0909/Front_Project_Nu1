import { Link } from "react-router-dom";
import Card from "../components/Card";
import Button from "../components/Button";

export default function ContactsPage() {
  return (
    <div style={{ maxWidth: "820px", margin: "24px auto", display: "flex", flexDirection: "column", gap: "16px" }}>
      <Card title="Контакты">
        <p style={{ margin: "0 0 6px" }}>Город: Алматы</p>
        <p style={{ margin: "0 0 6px" }}>Поддержка: support@cinemaapp.kz</p>
        <p style={{ margin: "0 0 14px" }}>Режим работы: ежедневно, 09:00–02:00</p>
        <Link to="/about" style={{ textDecoration: "none" }}>
          <Button type="button" variant="secondary">О сервисе</Button>
        </Link>
      </Card>
    </div>
  );
}
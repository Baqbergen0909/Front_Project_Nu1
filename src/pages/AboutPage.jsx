import { Link } from "react-router-dom";
import Card from "../components/Card";
import Button from "../components/Button";

export default function AboutPage() {
  return (
    <div style={{ maxWidth: "820px", margin: "24px auto", display: "flex", flexDirection: "column", gap: "16px" }}>
      <Card title="О нас">
        <p style={{ margin: "0 0 12px" }}>
          KinoGid — онлайн-кинотеатр и сервис подбора фильмов с сеансами в кинотеатрах Алматы.
        </p>
        <Link to="/movies" style={{ textDecoration: "none" }}>
          <Button type="button">Перейти в каталог</Button>
        </Link>
      </Card>
    </div>
  );
}
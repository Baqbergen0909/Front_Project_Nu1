import Button from "./Button";

export default function HeroSection({ heading, subheading, buttonText, bgImage }) {

  const defaultBg = "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80";

  return (
    <div 
      style={{ 
        position: "relative",
        padding: "80px 20px", 
        borderRadius: "16px", 
        margin: "25px 0", 
        color: "#fff",
        backgroundImage: `linear-gradient(to bottom, rgba(15, 15, 22, 0.85), rgba(15, 15, 22, 0.85)), url(${bgImage || defaultBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
        overflow: "hidden",
        textAlign: "center"
      }}
    >
      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        <h1 
          style={{ 
            fontSize: "36px", 
            fontWeight: "bold", 
            lineHeight: "1.3", 
            marginBottom: "15px",
            color: "#ffffff"
          }}
        >
          {heading}
        </h1>
        <p 
          style={{ 
            color: "#dddddd", 
            fontSize: "16px", 
            lineHeight: "1.5", 
            marginBottom: "25px" 
          }}
        >
          {subheading}
        </p>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Button variant="primary" onClick={() => alert("Переход к просмотру!")}>
            {buttonText || "Купить подписку"}
          </Button>
        </div>
      </div>
    </div>
  );
}
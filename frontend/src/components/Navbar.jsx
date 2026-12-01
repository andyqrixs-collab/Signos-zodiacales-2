function Navbar() {
  return (
    <nav style={{
      background: "#4b007a",
      padding: "12px 20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      position: "sticky",
      top: 0,
      zIndex: 100
    }}>
      <a href="#inicio" style={{ color: "white", textDecoration: "none", fontWeight: "bold", fontSize: "20px" }}>
        🌙✨ Zodiaco
      </a>

      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        <a href="#inicio" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Inicio</a>
        <a href="#signos" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Signos</a>
        <a href="#signos" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>❤️ Amor</a>
        <a href="#signos" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>👯 Amistad</a>
        <a href="#signos" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>💼 Trabajo</a>
        <a href="#signos" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>⭐ Curiosidades</a>
      </div>
    </nav>
  );
}

export default Navbar;
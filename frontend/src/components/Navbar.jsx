function Navbar() {
  return (
    <nav style={{ background: "#6a0dad", padding: "15px", display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap", position: "sticky", top: 0, zIndex: 100 }}>
      <a href="#inicio" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Inicio</a>
      <a href="#signos" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Signos</a>
      <a href="#enero" style={{ color: "white", textDecoration: "none" }}>Enero</a>
      <a href="#febrero" style={{ color: "white", textDecoration: "none" }}>Febrero</a>
      <a href="#marzo" style={{ color: "white", textDecoration: "none" }}>Marzo</a>
      <a href="#abril" style={{ color: "white", textDecoration: "none" }}>Abril</a>
      <a href="#mayo" style={{ color: "white", textDecoration: "none" }}>Mayo</a>
      <a href="#junio" style={{ color: "white", textDecoration: "none" }}>Junio</a>
      <a href="#julio" style={{ color: "white", textDecoration: "none" }}>Julio</a>
      <a href="#agosto" style={{ color: "white", textDecoration: "none" }}>Agosto</a>
      <a href="#septiembre" style={{ color: "white", textDecoration: "none" }}>Septiembre</a>
      <a href="#octubre" style={{ color: "white", textDecoration: "none" }}>Octubre</a>
      <a href="#noviembre" style={{ color: "white", textDecoration: "none" }}>Noviembre</a>
      <a href="#diciembre" style={{ color: "white", textDecoration: "none" }}>Diciembre</a>
    </nav>
  );
}

export default Navbar;         
function ZodiacCard({ nombre, fecha, img, queEs, comoEs, amor, amistad, trabajo, bueno, malo, alReves }) {
  return (
    <div style={{
      background: "white",
      borderRadius: "20px",
      padding: "20px",
      display: "flex",
      flexDirection: alReves ? "row-reverse" : "row",
      gap: "20px",
      alignItems: "flex-start",
      width: "100%",
      boxSizing: "border-box"
    }}>
      <img src={img} alt={nombre} style={{ width: "280px", height: "260px", objectFit: "cover", borderRadius: "15px", flexShrink: 0 }} />
      <div style={{ flex: 1 }}>
        <h2 style={{ color: "#6a0dad", margin: "0" }}>{nombre}</h2>
        <p style={{ fontWeight: "bold", color: "#555" }}>{fecha}</p>
        <p><b>¿Qué es?</b> {queEs}</p>
        <p><b>¿Cómo es?</b> {comoEs}</p>
        <p><b>❤️ Amor:</b> {amor}</p>
        <p><b>👯 Amistad:</b> {amistad}</p>
        <p><b>💼 Trabajo:</b> {trabajo}</p>
        <p><b>✅ Lo bueno:</b> {bueno}</p>
        <p><b>⚠️ Lo malo:</b> {malo}</p>
      </div>
    </div>
  );
}

export default ZodiacCard;
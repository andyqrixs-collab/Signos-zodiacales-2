function ZodiacCard({ id, nombre, fecha, img, queEs, comoEs, amor, amistad, trabajo, bueno, malo, alReves }) {
  return (
    <article id={id} className={`zodiac-card${alReves ? " zodiac-card--reverse" : ""}`}>
      <img className="zodiac-card__image" src={img} alt={`Ilustración del signo ${nombre}`} />
      <div className="zodiac-card__content">
        <h2>{nombre}</h2>
        <p className="zodiac-card__date">{fecha}</p>
        <p><b>¿Qué es?</b> {queEs}</p>
        <p><b>¿Cómo es?</b> {comoEs}</p>
        <p><b>❤️ Amor:</b> {amor}</p>
        <p><b>👯 Amistad:</b> {amistad}</p>
        <p><b>💼 Trabajo:</b> {trabajo}</p>
        <p><b>✅ Lo bueno:</b> {bueno}</p>
        <p><b>⚠️ Lo malo:</b> {malo}</p>
      </div>
    </article>
  );
}

export default ZodiacCard;
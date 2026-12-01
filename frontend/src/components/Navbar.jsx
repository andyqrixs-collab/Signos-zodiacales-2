function Navbar({ signos }) {
  return (
    <nav className="site-nav" aria-label="Navegación principal">
      <a className="site-nav__brand" href="#inicio">
        🌙✨ Zodiaco
      </a>
      <div className="site-nav__links">
        <a href="#inicio">Inicio</a>
        <a href="#signos">Signos</a>
        <details className="site-nav__dropdown">
          <summary>Elegir signo</summary>
          <div className="site-nav__menu" aria-label="Signos del zodiaco">
            {signos.map((signo, index) => (
              <a key={signo} href={`#signo-${index + 1}`}>
                {signo}
              </a>
            ))}
          </div>
        </details>
      </div>
    </nav>
  );
}

export default Navbar;
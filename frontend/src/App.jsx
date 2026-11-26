import ZodiacCard from "./components/ZodiacCard"
import "./App.css"

function App() {
  const signos = [
        {
      nombre: "Acuario",
      fecha: "20 Ene - 18 Feb",
      img: "/foto11.jpg",
      queEs: "Acuario es el signo de la creatividad y la libertad, es el onceavo signo del zodiaco y su elemento es Aire. Su planeta es Urano, el planeta de lo diferente y lo nuevo.",
      comoEs: "Acuario es inteligente, original y le encanta tener ideas nuevas. No le gusta que le digan qué hacer, le gusta ser libre y hacer las cosas a su manera.",
      amor: "En el amor es leal pero necesita su espacio.",
      amistad: "Es muy buen amigo, le gusta ayudar a la gente y se preocupa por el mundo.",
      trabajo: "En el trabajo es muy creativo, le encanta la tecnología y aprender cosas nuevas.",
      bueno: "Es original, inteligente y muy leal.",
      malo: "A veces es muy terco y quiere hacer todo a su manera."
    },
    {
      nombre: "Libra",
      fecha: "23 Sep - 22 Oct",
      img: "/foto7.jpg",
      queEs: "Libra es el signo de la balanza, es el séptimo signo del zodiaco y su elemento es Aire. Su planeta es Venus, el planeta del amor y la belleza.",
      comoEs: "Libra es justo, amable y siempre busca que todo esté en equilibrio. No le gustan las peleas, prefiere hablar y arreglar todo con calma.",
      amor: "En el amor es muy romántico y cariñoso, pero a veces le cuesta decidir porque quiere que todos queden felices.",
      amistad: "Es muy sociable, tiene muchos amigos y le encanta salir, escuchar música y verse bien.",
      trabajo: "En el trabajo es muy justo, le gusta trabajar en equipo y que todo salga bien para todos.",
      bueno: "Es amable, justo y muy buen amigo.",
      malo: "Le cuesta decidir y a veces piensa mucho en lo que dicen los demás."
    },
    {
  nombre: "Virgo",
  fecha: "23 Ago - 22 Sep",
  img: "/foto6.jpg",
  queEs: "Virgo es el signo de la virgen, es el sexto signo del zodiaco y su elemento es Tierra. Su planeta es Mercurio, el planeta de la mente.",
  comoEs: "Virgo es ordenado, inteligente y muy detallista. Le gusta que todo esté en su lugar y hacer las cosas bien.",
  amor: "En el amor es fiel y cariñoso, pero a veces le cuesta decir lo que siente. Cuando quiere a alguien lo cuida mucho.",
  amistad: "Es muy buen amigo, siempre ayuda y da buenos consejos. Le gusta escuchar y estar para los demás.",
  trabajo: "En el trabajo es muy responsable, le encanta ser ordenado y se esfuerza hasta que todo le sale bien.",
  bueno: "Es ordenado, inteligente y muy leal.",
  malo: "A veces es muy exigente y piensa mucho en los detalles."
},
    {
  nombre: "Escorpio",
  fecha: "23 Oct - 21 Nov",
  img: "/foto8.jpg",
  queEs: "Escorpio es el signo del escorpión, es el octavo signo del zodiaco y su elemento es Agua. Su planeta es Plutón, el planeta de los cambios y los secretos.",
  comoEs: "Escorpio es intenso, leal y muy misterioso, pero a veces le cuesta confiar en los demás.",
  amor: "En el amor es muy apasionado y cariñoso, cuando quiere a alguien lo quiere de verdad.",
  amistad: "Es muy leal, tiene pocos amigos pero los cuida mucho y siempre está para ellos.",
  trabajo: "En el trabajo es muy dedicado, no se rinde hasta que todo le sale bien.",
  bueno: "Es leal, valiente y muy buen amigo.",
  malo: "A veces es muy celoso y le cuesta perdonar.",
},
    
  ];

  return (
    <div className="pagina">
      <header className="header">
        <h1>✨ MIS SIGNOS ✨</h1>
        <p>Libra y Acuario</p>
      </header>

      {signos.map((s, i) => (
        <ZodiacCard key={s.nombre} signo={s} alReves={i % 2 === 1} />
      ))}
    </div>
  )
}

export default App
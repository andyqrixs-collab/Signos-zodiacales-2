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
  nombre: "Piscis",
  fecha: "19 Feb - 20 Mar",
  img: "/foto12.jpg",
  queEs: "Piscis es el último signo del zodiaco y su símbolo es dos peces. Su elemento es Agua y su planeta es Neptuno, el planeta de los sueños y la imaginación.",
  comoEs: "Piscis es soñador, sensible y muy cariñoso. Tiene mucha imaginación y siempre siente lo que sienten los demás.",
  amor: "En el amor es muy romántico y tierno. Cuando quiere a alguien lo da todo y le gusta cuidar y hacer sentir especial a su pareja.",
  amistad: "Como amigo es muy bueno y fiel. Siempre escucha, ayuda y está para ti cuando estás triste.",
  trabajo: "En el trabajo es muy creativo y dedicado. Le gusta el arte, la música y los trabajos donde puede ayudar a los demás.",
  bueno: "Es amable, creativo y muy buen amigo.",
  malo: "A veces se distrae mucho y le cuesta decir que no.",
},
{
  nombre: "Aries",
  fecha: "21 Mar - 19 Abr",
  img: "/foto1.jpg",
  queEs: "Aries es el primer signo del zodiaco y su símbolo es el carnero. Su elemento es Fuego y su planeta es Marte, el planeta de la energía y la fuerza.",
  comoEs: "Aries es valiente, directo y con mucha energía. Le gusta ser el primero y no le da miedo decir lo que piensa.",
  amor: "En el amor es muy apasionado y directo. Cuando le gusta alguien lo demuestra y le gusta cuidar y proteger a su pareja.",
  amistad: "Como amigo es muy divertido y leal. Siempre te defiende y te anima a hacer cosas nuevas.",
  trabajo: "En el trabajo es muy trabajador y líder. Le gusta mandar, tomar decisiones y terminar todo rápido.",
  bueno: "Es valiente, sincero y con mucha energía.",
  malo: "A veces se enoja rápido y quiere que todo sea ya.",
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
  queEs: "Virgo es el sexto signo del zodiaco y su símbolo es la virgen. Su elemento es Tierra y su planeta es Mercurio, el planeta de la comunicación y la mente.",
  comoEs: "Virgo es tranquilo, inteligente y muy observador. Le gusta que todo esté limpio y en orden y siempre se fija en los detalles que otros no ven.",
  amor: "En el amor es leal y muy detallista. No siempre dice lo que siente con palabras, pero lo demuestra cuidando y ayudando a la persona que quiere.",
  amistad: "Como amigo es muy confiable. Siempre está cuando lo necesitas, te escucha y te ayuda a resolver tus problemas con calma.",
  trabajo: "En el trabajo es muy dedicado y responsable Le gusta hacer las cosas bien y no se rinde hasta que todo queda perfecto.",
  bueno: "Es honesto, inteligente y muy trabajador.",
  malo: "A veces se preocupa demasiado y quiere que todo salga perfecto.",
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
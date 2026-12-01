import ZodiacCard from "./components/ZodiacCard";
import "./App.css";
import Navbar from "./components/Navbar";


function Navbar() {
  return (
    <nav style={{ background: "#6a0dad", padding: "15px", display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
      <a href="#inicio" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Inicio</a>
      <a href="#signos" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Signos</a>
    </nav>
  );
}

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
    malo: "A veces se distrae mucho y le cuesta decir que no."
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
    malo: "A veces se enoja rápido y quiere que todo sea ya."
  },
  {
    nombre: "Tauro",
    fecha: "20 Abr - 20 May",
    img: "/foto2.jpg",
    queEs: "Tauro es el signo del toro, es el segundo signo del zodiaco y su elemento es la tierra. Es un signo muy tranquilo y fuerte.",
    comoEs: "Tauro es tranquilo, paciente y muy leal. Le gusta la comida rica, la música y estar cómodo. Cuando quiere algo, no se rinde hasta conseguirlo.",
    amor: "En el amor es muy cariñoso y fiel. Le gusta cuidar a su pareja y que lo cuiden. Cuando se enamora, va en serio.",
    amistad: "Como amigo es muy leal y siempre está ahí para ayudarte. Le gusta pasar tiempo con sus amigos, comer rico y reírse mucho.",
    trabajo: "En el trabajo es muy trabajador y responsable. Le gusta hacer las cosas bien y con calma. No le gusta que lo apuren.",
    bueno: "Es leal, paciente y muy cariñoso.",
    malo: "A veces es muy terco y no le gusta cambiar de opinión."
  },
  {
    nombre: "Géminis",
    fecha: "21 May - 20 Jun",
    img: "/foto3.jpg",
    queEs: "Géminis es el signo de los gemelos, es el tercer signo del zodiaco y su elemento es el aire. Es un signo muy curioso y divertido.",
    comoEs: "Géminis es alegre, curioso y muy platicador. Le encanta aprender cosas nuevas, hacer amigos y siempre tiene algo que contar.",
    amor: "En el amor es divertido y cariñoso. Le gusta platicar mucho con su pareja y pasarla bien. Se aburre rápido si todo es muy serio.",
    amistad: "Como amigo es muy divertido y siempre te hace reír. Le gusta salir, conocer gente nueva y hacer muchos planes.",
    trabajo: "En el trabajo es muy creativo e inteligente. Le gusta hacer varias cosas a la vez y aprende muy rápido.",
    bueno: "Es divertido, inteligente y muy sociable.",
    malo: "A veces cambia mucho de opinión y le cuesta decidirse."
  },
  {
    nombre: "Cáncer",
    fecha: "21 Jun - 22 Jul",
    img: "/foto4.jpg",
    queEs: "Cáncer es el cuarto signo del zodiaco, representado por un cangrejo que protege su hogar. Su elemento es Agua y su planeta es la Luna, el planeta de las emociones. Cáncer es muy sensible, cariñoso y protector, siempre cuida a los que quiere como si fueran su familia.",
    comoEs: "Como amigo es muy sensible y cariñoso. Protege a los que quiere como mamá gallina. Llora con las películas y se preocupa mucho por sus amigos.",
    amor: "En el amor es muy cariñoso y protector.",
    amistad: "Como amigo es muy protector y siempre te escucha. Te cuida cuando estás triste y te hace sentir mejor.",
    trabajo: "En el trabajo es muy responsable y dedicado. Le gusta ayudar a los demás y que todo salga bien para todos.",
    bueno: "Es cariñoso, leal, protector y muy sensible.",
    malo: "A veces es muy sensible y se enoja o se pone triste fácil."
  },
  {
    nombre: "Leo",
    fecha: "23 Jul - 22 Ago",
    img: "/foto5.jpg",
    queEs: "Leo es el quinto signo del zodiaco, representado por un león fuerte y valiente. Su elemento es Fuego y su planeta es el Sol, el planeta que da luz y energía. Leo es muy generoso, divertido y le encanta brillar. Tiene mucho corazón y siempre quiere ser el protagonista.",
    comoEs: "Como amigo es generoso y divertido, le encanta ser el centro de atención. Tiene mucho corazón y siempre te hace reír.",
    amor: "En el amor es muy apasionado y generoso.",
    amistad: "Como amigo es muy generoso y leal. Le encanta hacer reír y que todos la pasen bien con él.",
    trabajo: "En el trabajo es muy líder y creativo. Le gusta mandar y que las cosas salgan perfectas. Motiva a los demás.",
    bueno: "Es generoso, valiente y con mucha energía.",
    malo: "A veces quiere ser siempre el centro y le cuesta aceptar que se equivoca."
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
    malo: "A veces se preocupa demasiado y quiere que todo salga perfecto."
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
    nombre: "Escorpio",
    fecha: "23 Oct - 21 Nov",
    img: "/foto8.jpg",
    queEs: "Escorpio es el signo del escorpión, es el octavo signo del zodiaco y su elemento es Agua. Su planeta es Plutón, el planeta de los cambios y los secretos.",
    comoEs: "Escorpio es intenso, leal y muy misterioso, pero a veces le cuesta confiar en los demás.",
    amor: "En el amor es muy apasionado y cariñoso, cuando quiere a alguien lo quiere de verdad.",
    amistad: "Es muy leal, tiene pocos amigos pero los cuida mucho y siempre está para ellos.",
    trabajo: "En el trabajo es muy dedicado, no se rinde hasta que todo le sale bien.",
    bueno: "Es leal, valiente y muy buen amigo.",
    malo: "A veces es muy celoso y le cuesta perdonar."
  },
  {
    nombre: "Sagitario",
    fecha: "22 Nov - 21 Dic",
    img: "/foto9.jpg",
    queEs: "Sagitario es el noveno signo del zodiaco, representado por un centauro con arco y flecha. Su elemento es Fuego y su planeta es Júpiter, el planeta de la suerte y los viajes. Sagitario es muy libre, alegre y aventurero, siempre busca aprender y vivir cosas nuevas.",
    comoEs: "Como amigo es aventurero y muy divertido, siempre tiene un plan para salir. Es honesto y dice lo que piensa, aunque a veces sin filtro. Siempre ve el lado bueno.",
    amor: "En el amor es muy alegre y honesto.",
    amistad: "Como amigo es muy divertido y honesto. Le encanta salir, viajar y vivir aventuras con sus amigos. Siempre está de buen humor.",
    trabajo: "En el trabajo es muy optimista y trabajador. Le gusta aprender cosas nuevas y no le tiene miedo a los retos.",
    bueno: "Es honesto, divertido, aventurero y muy optimista.",
    malo: "A veces dice las cosas sin pensar y se aburre rápido."
  },
  {
    nombre: "Capricornio",
    fecha: "22 Dic - 19 Ene",
    img: "/foto10.jpg",
    queEs: "Capricornio es el décimo signo del zodiaco, representado por una cabra. Su elemento es Tierra y su planeta es Saturno, el planeta de la disciplina. Capricornio es muy responsable, trabajador y serio. Quiere lograr todo lo que se propone y no se rinde.",
    comoEs: "Como amigo es responsable y serio, pero cuando agarra confianza es muy chistoso. Siempre cumple lo que promete.",
    amor: "En el amor es muy leal y serio.",
    amistad: "Como amigo es muy leal y responsable. Aunque sea serio, siempre está para ayudarte cuando lo necesitas.",
    trabajo: "En el trabajo es muy trabajador y ordenado. Le gusta hacer todo perfecto y no se rinde hasta lograrlo.",
    bueno: "Es responsable, trabajador y muy leal.",
    malo: "A veces es muy serio y le cuesta relajarse."
  }
];

  return (
    <div style={{ background: "#f2e6ff", minHeight: "100vh" }}>
      {/* AQUÍ ESTÁ TU NAV */}
      <nav style={{ background: "#6a0dad", padding: "15px", display: "flex", gap: "20px", justifyContent: "center", position: "sticky", top: 0 }}>
        <a href="#inicio" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Inicio</a>
        <a href="#signos" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Signos</a>
      </nav>

      <div id="inicio" style={{ textAlign: "center", padding: "30px" }}>
        <h1 style={{ color: "#6a0dad" }}>Signos del Zodiaco</h1>
        <p>Conoce tu signo, cómo eres en el amor, amistad y trabajo.</p>
      </div>

      <div id="signos" style={{ display: "flex", flexDirection: "column", gap: "30px", maxWidth: "900px", margin: "0 auto", padding: "20px" }}>
        {signos.map((signo, index) => (
          <ZodiacCard key={signo.nombre} {...signo} alReves={index % 2 === 1} />
        ))}
      </div>
    </div>
  );

export default App;             
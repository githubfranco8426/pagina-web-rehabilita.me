import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Estimulación temprana en Iquique | Rehabilítame Kids",
  description:
    "Estimulación temprana de 0 a 3 años, kinesiología y fonoaudiología infantil en Iquique. Consulta por una primera evaluación o atención a domicilio.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/kids-media/icono-kids.png", type: "image/png", sizes: "192x192" }],
    apple: [{ url: "/kids-media/icono-kids.png", sizes: "192x192" }],
  },
  openGraph: {
    title: "Estimulación temprana en Iquique | Rehabilítame Kids",
    description:
      "Estimulación temprana de 0 a 3 años, kinesiología y fonoaudiología infantil en Iquique. Consulta por una primera evaluación o atención a domicilio.",
    locale: "es_CL",
    siteName: "Rehabilítame Kids",
    type: "website",
    url: "/",
    images: [
      {
        url: "/kids-media/portada-social-kids.jpg",
        width: 1200,
        height: 630,
        alt: "Rehabilítame Kids: estimulación temprana en Iquique con Franco y Bárbara",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Estimulación temprana en Iquique | Rehabilítame Kids",
    description:
      "Estimulación temprana de 0 a 3 años, kinesiología y fonoaudiología infantil en Iquique. Consulta por una primera evaluación o atención a domicilio.",
    images: ["/kids-media/portada-social-kids.jpg"],
  },
};

const instagramUrl = "https://www.instagram.com/rehabilitamekids/";

const familyVideos = [
  {
    slug: "crecer-en-movimiento",
    title: "Crecer en movimiento",
    duration: "39 segundos",
    takeaway: "Rueden una pelota entre ustedes y dale tiempo para intentar devolverla.",
    transcript: [
      "¿Qué es el desarrollo psicomotor? Es aprender a controlar el cuerpo para explorar y jugar.",
      "Caminar, correr y patear una pelota ponen en juego el equilibrio y la coordinación. Al tomar un crayón o apilar bloques, practican movimientos más precisos.",
      "Ofrécele un espacio seguro para moverse. Hagan rodar una pelota y dale tiempo para intentar.",
      "Si tienes dudas o perdió una habilidad que ya tenía, consulta con su equipo de salud.",
    ],
  },
  {
    slug: "mira-su-mano",
    title: "Mira su mano",
    duration: "19 segundos",
    takeaway: "Cuando apilen bloques, fíjate en cómo se abre su mano al apoyar cada bloque.",
    transcript: [
      "¿En qué momento suelta el bloque? Volvamos al momento de poner el bloque.",
      "Primero, lo agarra con los dedos. Después, lo acomoda sobre la torre. Cuando el bloque se apoya, abre la mano.",
      "La próxima vez que jueguen, fíjate en cómo lo suelta.",
    ],
  },
];

function InstagramIcon() {
  return (
    <svg className="ki" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.75" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const structuredData = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": "https://rehabilitame.cl/#kids",
  name: "Rehabilítame Kids",
  url: "https://rehabilitame.cl/",
  telephone: "+56937381137",
  sameAs: [instagramUrl],
  logo: "https://rehabilitame.cl/kids-media/icono-kids.png",
  image: "https://rehabilitame.cl/kids-media/portada-social-kids.jpg",
  areaServed: ["Iquique", "Alto Hospicio"],
  description:
    "Estimulación temprana de 0 a 3 años, kinesiología y fonoaudiología infantil en Iquique. Consulta por una primera evaluación o atención a domicilio.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "José Francisco Vergara 3391, oficina 202",
    addressLocality: "Iquique",
    addressCountry: "CL",
  },
};

export default function KidsHomePage() {
  return (
    <div className="kids-page">
      <link rel="stylesheet" href="/kids-media/home.css" />
      <style>{`.kids-page .kids .booking{scroll-margin-top:1.2rem;padding-bottom:clamp(28px,3vw,50px)}
.kids-page .kids .booking-intro{margin-top:.95rem;max-width:64ch}
.kids-page .kids .launch-offer{isolation:isolate;position:relative;overflow:hidden;display:grid;gap:18px;align-items:center;margin:1.2rem 0 1.4rem;padding:clamp(20px,4vw,42px);border-radius:26px;color:#fff9ed;background:linear-gradient(118deg,#164c42,#216655);border:1px solid #326a5e}
.kids-page .kids .launch-offer:after{content:"";position:absolute;z-index:-1;pointer-events:none;right:-46px;top:-132px;width:270px;height:270px;border:1px solid #ffffff29;border-radius:50%;box-shadow:0 0 0 28px #ffffff10,0 0 0 60px #ffffff08}
.kids-page .kids .launch-offer .launch-badge{margin:0 0 .7rem;display:inline-block;width:max-content;max-width:100%;padding:.4rem .72rem;border-radius:99px;background:#edf3db;color:#1a493e;font-size:.75rem;font-weight:800;letter-spacing:.055em;text-transform:uppercase}
.kids-page .kids .launch-offer .launch-title{margin:0;color:#fff9ed;font-size:clamp(1.36rem,3.5vw,2.25rem);line-height:1.12}
.kids-page .kids .launch-offer .launch-description{margin:.65rem 0 0;max-width:47ch;color:#eef5e9}
.kids-page .kids .launch-price{margin:0;display:flex;flex-flow:row wrap;align-items:baseline;gap:.28rem .7rem}
.kids-page .kids .launch-price strong{display:inline-block;letter-spacing:-.045em;font-size:clamp(2.9rem,8vw,5.2rem);line-height:.95;color:#fffbe8}
.kids-page .kids .launch-price span{color:#eef5e9;font-weight:750;white-space:nowrap}
@media(min-width:720px){.kids-page .kids .launch-offer{grid-template-columns:minmax(0,1fr) auto;gap:34px}.kids-page .kids .launch-price{display:grid;justify-items:end;gap:.42rem}}
.kids-page .kids .booking-grid{display:grid;grid-template-columns:1fr;gap:12px;margin-top:20px}
.kids-page .kids .booking-grid .card{display:flex;flex-direction:column;align-items:flex-start;padding:1.15rem;gap:.65rem;border:1px solid var(--line);border-radius:22px}
.kids-page .kids .booking-grid .card p{margin:0 0 .35rem}
.kids-page .kids .booking-grid .card .btn{margin-top:auto;max-width:100%;white-space:normal}
.kids-page .kids .booking-help{background:#f7f4eb}
.kids-page .kids .booking-note{font-size:.95rem;margin-top:1rem;color:#49605a}
.kids-page .kids .wide .adults-link,.kids-page .kids .mobile-nav .adults-link{font-weight:850;color:#176451}
.kids-page .kids .mobile-book{display:none}
.kids-page .kids .social-inline{display:inline-flex;align-items:center;gap:.45rem;margin-top:.85rem;min-height:40px;font-size:.94rem;font-weight:800}
.kids-page .kids .social-inline .ki,.kids-page .kids .social-copy .eyebrow .ki{width:18px;height:18px}
.kids-page .kids .booking-grid .booking-meta{font-weight:850;color:#185c4c;font-size:.93rem;margin-top:auto}
.kids-page .kids .booking-grid .booking-meta + .btn{margin-top:0}
.kids-page .kids .social-panel{display:grid;gap:clamp(16px,3vw,40px);align-items:center;border:1px solid #d8dfd5;border-radius:28px;background:#f4f7ef;padding:clamp(18px,4vw,44px)}
.kids-page .kids .social-copy h2{margin:.45rem 0 .6rem}
.kids-page .kids .social-copy>p:not(.eyebrow){max-width:54ch}
.kids-page .kids .bar .logo,.kids-page .kids .foot .logo{width:clamp(168px,21vw,247px)}
.kids-page .kids .team-feature{margin:0;min-width:0;padding:clamp(8px,1vw,12px);background:#fffefa;border:1px solid #d6e0d4;border-radius:clamp(19px,3vw,31px);box-shadow:0 14px 34px #24473c1a}
.kids-page .kids .team-feature>img{width:100%;height:auto;display:block;border-radius:clamp(13px,2vw,22px);aspect-ratio:1.31;object-fit:cover;object-position:center 36%}
.kids-page .kids .team-feature figcaption{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:clamp(9px,1.8vw,19px);padding:clamp(11px,1.6vw,17px) .35rem .3rem;color:#164538}
.kids-page .kids .team-mark{width:clamp(43px,6.5vw,68px);height:auto;display:block;border-radius:14px}
.kids-page .kids .team-id{display:grid;gap:.12rem;line-height:1.26}
.kids-page .kids .team-id span{font-size:.86rem;font-weight:750}
.kids-page .kids .team-id span:first-child{font-size:.69rem;text-transform:uppercase;letter-spacing:.09em}
.kids-page .kids .team-id strong{font-size:clamp(1.48rem,3.6vw,2.55rem);letter-spacing:-.035em;line-height:1.12}
.kids-page .kids .social-copy .btn{margin-top:.9rem;max-width:100%;white-space:normal}
.kids-page .kids .social-ideas{list-style:none;display:grid;gap:8px;padding:0;margin:0;min-width:0}
.kids-page .kids .social-ideas li{background:#e8efe5;border:1px solid #d8e4d7;border-radius:16px;padding:.7rem .75rem;display:grid;grid-template-columns:2rem minmax(0,1fr);gap:.65rem;align-items:start}
.kids-page .kids .social-ideas li:nth-child(2){background:#f6edda;border-color:#eee1c3}
.kids-page .kids .social-ideas li:nth-child(3){background:#eeeaf4;border-color:#e3dcec}
.kids-page .kids .social-ideas li>span{display:grid;place-items:center;border-radius:50%;width:2rem;aspect-ratio:1;background:#1f5d4d;color:#fff;font-size:.75rem;font-weight:900}
.kids-page .kids .social-ideas h3{font-size:1rem;line-height:1.25;text-wrap:initial;color:#204638}
.kids-page .kids .social-ideas p{font-size:.9rem;line-height:1.38;margin-top:.14rem}
@media(min-width:760px){.kids-page .kids .social-panel{grid-template-columns:minmax(0,1.18fr) minmax(0,1fr)}}
@media(min-width:900px){.kids-page .kids .wide{gap:clamp(12px,1.65vw,26px)}}
@media(min-width:720px){.kids-page .kids .booking-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}}
@media(max-width:719px){
 .kids-page .kids .mobile-book{display:grid;grid-template-columns:1fr 1fr;gap:.55rem;position:fixed;inset:auto 0 0;z-index:6;background:#fffefa;border-top:1px solid #d8dfd5;padding:.5rem 4.5% calc(.5rem + env(safe-area-inset-bottom,0px));box-shadow:0 -4px 18px #133c3412}
 .kids-page .kids .mobile-book .btn{padding:8px;min-width:0;min-height:46px}
 .kids-page .kids .foot{padding-bottom:calc(92px + env(safe-area-inset-bottom,0px))}
}`}</style>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <div className="kids">
        <a className="skip" href="#contenido">
          Saltar al contenido
        </a>
        <header className="top">
          <div className="wrap bar">
            <a href="#contenido">
              <img
                className="logo"
                src="/kids-media/marca-kids.webp"
                alt="Rehabilítame Kids"
                width="620"
                height="112"
              />
            </a>
            <nav className="wide" aria-label="Navegación principal">
              <a href="#acompanamiento">Servicios</a>
              <a href="#primera-sesion">Primera sesión</a>
              <a href="#equipo">Equipo</a>
              <a href="#preguntas">Preguntas</a>
              <a href="#videos" className="social-nav">Videos</a>
              <a className="adults-link" href="/adultos">Adultos</a>
            </nav>
            <a
              className="book-small"
              href="#agendar"
            >
              <svg
                className="ki"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="16" rx="3"></rect>
                <path d="M7 3v4m10-4v4M3 10h18m-14 5h3"></path>
              </svg>{" "}
              Agendar hora
            </a>
            <details className="mobile-nav">
              <summary aria-label="Menú principal">
                <svg
                  className="ki"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 6h18M3 12h18M3 18h18"></path>
                </svg>
              </summary>
              <nav aria-label="Navegación móvil">
                <a href="#acompanamiento">Servicios</a>
                <a href="#primera-sesion">Primera sesión</a>
                <a href="#equipo">Equipo</a>
                <a href="#preguntas">Preguntas</a>
                <a href="#videos" className="social-nav">Videos</a>
                <a className="adults-link" href="/adultos">Adultos</a>
              </nav>
            </details>
          </div>
        </header>
        <main id="contenido">
          <section className="hero">
            <div className="wrap hero-grid">
              <div className="intro">
                <div className="local">
                  <svg
                    className="ki"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"></path>
                    <circle cx="12" cy="10" r="2.5"></circle>
                  </svg>{" "}
                  De 0 a 3 años · Iquique
                </div>
                <h1>
                  <em>Estimulación temprana</em> en Iquique
                </h1>
                <p>
                  Acompañamos cómo tu hijo se mueve, juega y se comunica. En la primera evaluación escuchamos tus dudas y vemos contigo por dónde empezar.
                </p>
                <div className="actions">
                  <a
                    className="btn primary"
                    href="#agendar"
                  >
                    <svg
                      className="ki"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="5" width="18" height="16" rx="3"></rect>
                      <path d="M7 3v4m10-4v4M3 10h18m-14 5h3"></path>
                    </svg>
                    Agendar evaluación
                  </a>
                  <a
                    className="btn outline"
                    href="https://wa.me/56937381137?text=Hola%2C%20quisiera%20orientaci%C3%B3n%20sobre%20atenci%C3%B3n%20temprana%20para%20mi%20hijo%20o%20hija."
                  >
                    <svg
                      className="ki"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M21 11.8A9 9 0 0 1 7.2 19.5L3 21l1.2-4.5A9 9 0 1 1 21 11.8Z"></path>
                      <path
                        d="M8.2 7.5c-.7 1.2 0 3.4 2 5.5s4.4 3 5.6 2.1l.6-1.1-2.7-1.4-.8.8a7 7 0 0 1-2.7-2.8l.6-.9L9.5 7Z"
                        strokeWidth="1.25"
                      ></path>
                    </svg>
                    Consultar por WhatsApp
                  </a>
                </div>
                <a className="social-inline" href={instagramUrl}><InstagramIcon /> @rehabilitamekids</a>
              </div>
              <figure className="team-feature">
                <img
                  src="/kids-media/equipo-portada.webp"
                  width="1086"
                  height="950"
                  alt="Franco y Bárbara, equipo de Rehabilítame Kids"
                  fetchPriority="high"
                />
                <figcaption>
                  <img className="team-mark" src="/kids-media/icono-kids.png" alt="" width="192" height="192" />
                  <div className="team-id">
                    <span>Conoce al equipo</span>
                    <strong>Franco y Bárbara</strong>
                    <span>Kinesiología y fonoaudiología infantil</span>
                  </div>
                </figcaption>
              </figure>
            </div>
          </section>
          <section className="booking section wrap" id="agendar" aria-labelledby="agendar-titulo">
            <p className="eyebrow">Primera evaluación</p>
            <h2 id="agendar-titulo">¿Qué te gustaría consultar?</h2>
            <div className="launch-offer" aria-label="Valor de lanzamiento de Rehabilítame Kids">
              <div>
                <p className="launch-badge">Valor de lanzamiento</p>
                <h3 className="launch-title">Evaluaciones y sesiones infantiles</h3>
                <p className="launch-description">Kinesiología y fonoaudiología en nuestra consulta de Iquique.</p>
              </div>
              <p className="launch-price"><strong>$30.000</strong><span>por atención</span></p>
            </div>
            <p className="booking-intro">Elige una evaluación para ver los horarios. Para coordinar sesiones de seguimiento o si no sabes por dónde empezar, escríbenos por WhatsApp.</p>
            <div className="booking-grid">
              <article className="card tone-0">
                <h3>Evaluación kinésica infantil</h3>
                <p>Para dudas sobre cómo tu hijo se mueve y explora. Incluye informe.</p>
                <p className="booking-meta">30 min · $30.000</p>
                <a className="btn outline" href="https://app-centro-rehabilitame.vercel.app/reservar/a1fb313e-8d87-4757-b686-744755e67b50">Horarios de kinesiología</a>
              </article>
              <article className="card tone-2">
                <h3>Evaluación fonoaudiológica infantil</h3>
                <p>Para dudas sobre sus gestos, lenguaje o habla.</p>
                <p className="booking-meta">30 min · $30.000</p>
                <a className="btn outline" href="https://app-centro-rehabilitame.vercel.app/reservar/92d37056-16d5-4ca1-925e-b8c795e1be23">Horarios de fonoaudiología</a>
              </article>
              <article className="card booking-help">
                <h3>Necesito orientación para elegir</h3>
                <p>Pregúntanos por la primera visita, atención a domicilio o kinesiología respiratoria infantil.</p>
                <a className="btn primary" href="https://wa.me/56937381137?text=Hola%2C%20quisiera%20orientaci%C3%B3n%20sobre%20una%20primera%20evaluaci%C3%B3n%20infantil.">Consultar por WhatsApp</a>
              </article>
            </div>
            <p className="booking-note">Consulta en José Francisco Vergara 3391, oficina 202, Iquique. Domicilios en Iquique y Alto Hospicio, previa coordinación.</p>
          </section>
          <section className="section wrap" id="acompanamiento">
            <div className="secthead">
              <div>
                <p className="eyebrow">Nuestros servicios</p>
                <h2>Atención temprana y neurodesarrollo</h2>
              </div>
              <p>
                En estimulación temprana partimos de lo que tu hijo ya puede
                hacer y de las preguntas que traes de casa.
              </p>
            </div>
            <div className="cards">
              <article className="card tone-0">
                <div className="tile-icon">
                  <svg
                    className="ki"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m3 20 6-6 4 2 8-9M15 7h6v6"></path>
                    <circle cx="6.5" cy="7" r="3"></circle>
                  </svg>
                </div>
                <span className="tag">Movimiento</span>
                <h3>Movimiento y desarrollo motor</h3>
                <p>
                  Observamos cómo sostiene la cabeza, se sienta, gatea y da sus
                  primeros pasos. Evaluamos el tono muscular y seguimos sus
                  avances contigo.
                </p>
              </article>
              <article className="card tone-1">
                <div className="tile-icon">
                  <svg
                    className="ki"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 4h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-6l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"></path>
                    <path d="M21 8v9h-3v4l-5-4"></path>
                  </svg>
                </div>
                <span className="tag">Comunicación</span>
                <h3>Fonoaudiología infantil y comunicación</h3>
                <p>
                  Acompañamos el lenguaje, el habla y la interacción durante el
                  juego. También evaluamos la lactancia, el frenillo lingual y
                  la motricidad orofacial.
                </p>
              </article>
              <article className="card tone-2">
                <div className="tile-icon">
                  <svg
                    className="ki"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="5" y="4" width="15" height="18" rx="3"></rect>
                    <path d="M9 4V2h7v3H9m0 8 2 2 5-5"></path>
                  </svg>
                </div>
                <span className="tag">Desarrollo</span>
                <h3>Evaluación integral del desarrollo</h3>
                <p>
                  Conversamos sobre tus inquietudes y observamos el movimiento,
                  la comunicación y las respuestas sensoriales para acordar qué
                  necesita tu hijo.
                </p>
              </article>
            </div>
            <aside className="resp">
              <div className="resp-icon">
                <svg
                  className="ki"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M10 4v6c-1 3-3 4-5 5m9-11v6c1 3 3 4 5 5M9 8C7 4 2 12 2 18c0 4 7 2 8-2v-5m5-3c2-4 7 4 7 10 0 4-7 2-8-2v-5"></path>
                </svg>
              </div>
              <div>
                <small>Servicio complementario</small>
                <h3>Kinesiología respiratoria infantil</h3>
                <p>
                  Evaluamos cuadros bronquiales y apoyamos el manejo de crisis
                  obstructivas según indicación clínica. Trabajamos la higiene
                  bronquial y enseñamos a la familia los cuidados indicados para
                  casa.
                </p>
              </div>
            </aside>
          </section>
          <section className="first" id="primera-sesion">
            <div className="wrap two">
              <div>
                <p className="eyebrow">La primera sesión</p>
                <h2>Un espacio para entender lo que te preocupa.</h2>
                <p>
                  La evaluación inicial permite conocer a tu hijo y acordar por
                  dónde empezar. En las sesiones de seguimiento practicamos lo
                  acordado, revisamos avances y ajustamos el plan.
                </p>
                <a
                  className="btn primary"
                  href="#agendar"
                >
                  <svg
                    className="ki"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="16" rx="3"></rect>
                    <path d="M7 3v4m10-4v4M3 10h18m-14 5h3"></path>
                  </svg>
                  Agendar evaluación
                </a>
              </div>
              <ol className="process">
                <li>
                  <h3>Escuchamos y observamos</h3>
                  <p>
                    Escuchamos tu historia y observamos a tu hijo en el juego y
                    el movimiento. Según sus necesidades, coordinamos la mirada
                    de kine y fono.
                  </p>
                </li>
                <li>
                  <h3>Orientación para tu familia</h3>
                  <p>
                    Conversamos sobre lo que observamos y practicamos
                    estrategias que puedas incorporar a sus rutinas.
                  </p>
                </li>
                <li>
                  <h3>Un plan de trabajo compartido</h3>
                  <p>
                    Acordamos objetivos y definimos si corresponde seguimiento,
                    intervención o derivación.
                  </p>
                </li>
              </ol>
            </div>
          </section>
          <section className="section wrap" id="equipo">
            <p className="eyebrow">Equipo profesional</p>
            <h2>Conoce a quienes te acompañan</h2>
            <div className="team-grid">
              <article className="person">
                <img
                  loading="lazy"
                  src="/kids-media/franco.webp"
                  width="180"
                  height="220"
                  alt="Franco Tabilo Díaz, kinesiólogo"
                />
                <div>
                  <small>Kinesiología infantil</small>
                  <h3>Franco E. Tabilo Díaz</h3>
                  <p>
                    Desarrollo motor temprano y atención respiratoria infantil.
                    Posgrado en terapia respiratoria y maxilofacial, con
                    experiencia en atención pediátrica intensiva y de urgencia.
                  </p>
                </div>
              </article>
              <article className="person">
                <img
                  loading="lazy"
                  src="/kids-media/barbara.webp"
                  width="180"
                  height="220"
                  alt="Bárbara Covarrubias Piñero, fonoaudióloga"
                />
                <div>
                  <small>Fonoaudiología infantil</small>
                  <h3>Bárbara E. Covarrubias Piñero</h3>
                  <p>
                    Comunicación, lenguaje y alimentación en la infancia.
                    Formación de posgrado en neurorehabilitación y en lactancia
                    materna y frenillo lingual.
                  </p>
                </div>
              </article>
            </div>
            <p className="registry">
              Puedes buscar a cada profesional por su nombre en el{" "}
              <a href="https://rnpi.superdesalud.gob.cl/">
                registro de la Superintendencia de Salud
              </a>
              .
            </p>
          </section>
          <section className="modes">
            <div className="wrap section">
              <p className="eyebrow">Modalidades de atención</p>
              <h2>En consulta o en casa</h2>
              <div className="mode-grid">
                <article>
                  <svg
                    className="ki"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="4" y="3" width="16" height="18" rx="2"></rect>
                    <path d="M10 21v-5h4v5M9 9h6m-3-3v6"></path>
                  </svg>
                  <h3>Atención en consulta</h3>
                  <p>
                    Un espacio adaptado y seguro para observar, jugar y
                    practicar juntos.
                  </p>
                  <address>
                    José Francisco Vergara 3391, oficina 202, Iquique.
                  </address>
                  <a href="#agendar">
                    Ver horarios y agendar en consulta
                  </a>
                </article>
                <article>
                  <svg
                    className="ki"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m2 11 10-8 10 8M5 9v12h14V9M9 21v-7h6v7"></path>
                  </svg>
                  <h3>Atención a domicilio</h3>
                  <p>
                    Observamos cómo se desenvuelve tu hijo en su entorno natural
                    y trabajamos con los objetos y rutinas de tu hogar.
                  </p>
                  <address>
                    Cobertura en Iquique y Alto Hospicio, previa coordinación.
                  </address>
                  <a href="https://app-centro-rehabilitame.vercel.app/solicitar-evaluacion">
                    Solicitar evaluación a domicilio
                  </a>
                </article>
              </div>
            </div>
          </section>
          <section className="quote wrap">
            <p className="eyebrow">Experiencias de familias</p>
            <blockquote>
              “El seguimiento del frenillo lingual de mi bebé fue muy claro y
              cercano. Nos explicaron cada paso de la lactancia.”
            </blockquote>
            <p>
              <strong>Camila S.</strong> · Madre
            </p>
          </section>
          <section className="section wrap" id="videos" aria-labelledby="videos-titulo">
            <h2 id="videos-titulo">Videos para jugar en casa</h2>
            <p className="family-videos-intro">
              Mira cómo se mueve tu peque y prueba una idea en su próximo juego.
            </p>
            <div className="family-videos">
              {familyVideos.map((video) => {
                const media = `/kids-media/videos/${video.slug}`;

                return (
                  <article className="family-video" key={video.slug}>
                    <h3 id={`video-${video.slug}`}>{video.title}</h3>
                    <p className="family-video-duration">{video.duration}</p>
                    <video
                      aria-labelledby={`video-${video.slug}`}
                      controls
                      playsInline
                      preload="none"
                      poster={`${media}.webp`}
                      width={720}
                      height={1280}
                    >
                      <source src={`${media}.mp4`} type="video/mp4" />
                      <a href={`${media}.mp4`}>Descargar {video.title}</a>
                    </video>
                    <p>{video.takeaway}</p>
                    <details>
                      <summary>Leer la transcripción</summary>
                      {video.transcript.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </details>
                  </article>
                );
              })}
            </div>
          </section>
          <section className="section wrap" id="instagram" aria-labelledby="instagram-titulo">
            <div className="social-panel">
              <div className="social-copy">
                <p className="eyebrow"><InstagramIcon /> Rehabilítame Kids en Instagram</p>
                <h2 id="instagram-titulo">Ideas de juego para seguir en casa</h2>
                <p>No necesitas juguetes nuevos para jugar juntos. En Instagram compartimos ideas sencillas para sumar movimiento y conversación a lo que ya hacen en casa.</p>
                <a className="btn primary" href={instagramUrl}><InstagramIcon /> Ver @rehabilitamekids</a>
              </div>
              <ul className="social-ideas" aria-label="Ideas de juego">
                <li><span aria-hidden="true">01</span><div><h3>Movimiento</h3><p>Pon su juguete favorito cerca y deja que explore cómo alcanzarlo.</p></div></li>
                <li><span aria-hidden="true">02</span><div><h3>Comunicación</h3><p>Haz rodar un autito, di «brrrum» y espera a ver cómo responde.</p></div></li>
                <li><span aria-hidden="true">03</span><div><h3>Juego en casa</h3><p>Jueguen a esconder un juguete bajo un paño y encontrarlo juntos.</p></div></li>
              </ul>
            </div>
          </section>
          <section className="faq" id="preguntas">
            <div className="wrap two">
              <div>
                <p className="eyebrow">Antes de agendar</p>
                <h2>Preguntas frecuentes</h2>
                <p>
                  Si tienes otra duda, puedes{" "}
                  <a href="https://wa.me/56937381137?text=Hola%2C%20quisiera%20orientaci%C3%B3n%20sobre%20atenci%C3%B3n%20temprana%20para%20mi%20hijo%20o%20hija.">
                    conversar con el equipo por WhatsApp
                  </a>
                  .
                </p>
              </div>
              <div className="questions">
                <details>
                  <summary>
                    ¿Cuándo conviene consultar por el desarrollo de mi hijo?
                  </summary>
                  <p>
                    Puedes consultar si tienes dudas sobre cómo se mueve, juega,
                    se comunica o responde a lo que le rodea. Cuéntanos qué has
                    observado y desde cuándo para orientarte sobre la evaluación
                    más adecuada.
                  </p>
                </details>
                <details>
                  <summary>¿Puedo pedir reembolso en mi Isapre?</summary>
                  <p>
                    Emitimos boleta de honorarios para que puedas solicitar el
                    reembolso. Antes de reservar, consulta con tu Isapre la
                    cobertura de tu plan y si te exige una orden médica.
                  </p>
                </details>
                <details>
                  <summary>
                    ¿La evaluación y el seguimiento tienen el mismo valor?
                  </summary>
                  <p>
                    Sí. Durante el lanzamiento, las evaluaciones y sesiones de
                    kinesiología y fonoaudiología infantil en consulta cuestan
                    $30.000 por atención. La atención a domicilio se cotiza por separado.
                  </p>
                </details>
                <details>
                  <summary>¿Cuánto dura una sesión?</summary>
                  <p>
                    La agenda en consulta indica 30 minutos para la evaluación
                    infantil de fonoaudiología y 45 minutos para su sesión de
                    tratamiento. La evaluación kinésica con informe figura con
                    30 minutos. Al reservar puedes revisar la duración de la
                    prestación elegida.
                  </p>
                </details>
                <details>
                  <summary>¿Qué medios de pago aceptan?</summary>
                  <p>
                    Puedes pagar en efectivo o por transferencia. Al coordinar
                    tu atención, el equipo te indicará los datos de pago y el
                    valor de la prestación.
                  </p>
                </details>
              </div>
            </div>
          </section>
        </main>
        <footer>
          <div className="wrap foot">
            <a href="#contenido">
              <img
                className="logo"
                src="/kids-media/marca-kids.webp"
                alt="Rehabilítame Kids"
                width="620"
                height="112"
              />
            </a>
            <div>
              <a href="https://rehabilitame.cl/adultos">Atención de adultos</a>
              <a href={instagramUrl}>
                Instagram Kids
              </a>
              <a href="https://rehabilitame.cl/politica-de-privacidad">
                Privacidad
              </a>
            </div>
          </div>
        </footer>
        <nav className="mobile-book" aria-label="Accesos para agendar">
          <a className="btn primary" href="#agendar">Agendar</a>
          <a className="btn outline" href="https://wa.me/56937381137?text=Hola%2C%20quisiera%20orientaci%C3%B3n%20sobre%20una%20primera%20evaluaci%C3%B3n%20infantil.">WhatsApp</a>
        </nav>
      </div>
    </div>
  );
}



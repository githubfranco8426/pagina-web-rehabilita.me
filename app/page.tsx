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
    tone: "tone-0",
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
    tone: "tone-2",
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
      <style>{`.kids-page .kids .booking{scroll-margin-top:16px;padding-bottom:clamp(32px,4vw,56px)}
.kids-page .kids .booking-intro{margin-top:16px;max-width:64ch;color:var(--ink-2)}
.kids-page .kids .launch-offer{position:relative;display:grid;gap:16px;align-items:center;margin:24px 0;padding:clamp(24px,4vw,40px);border-radius:28px;color:#fff;background:var(--green)}
.kids-page .kids .launch-offer .launch-badge{margin:0 0 12px;display:inline-block;width:max-content;max-width:100%;padding:4px 12px;border-radius:999px;background:var(--dev-block);color:#3d2e06;font-size:.9rem;font-weight:800}
.kids-page .kids .launch-offer .launch-title{margin:0;color:#fff;font-size:clamp(1.4rem,3.4vw,2.2rem);font-weight:800;line-height:1.12;letter-spacing:-.02em}
.kids-page .kids .launch-offer .launch-description{margin:8px 0 0;max-width:47ch;color:#dcece3}
.kids-page .kids .launch-price{margin:0;display:flex;flex-flow:row wrap;align-items:baseline;gap:4px 12px}
.kids-page .kids .launch-price strong{display:inline-block;font-weight:800;letter-spacing:-.035em;font-variant-numeric:tabular-nums;font-size:clamp(3rem,8vw,5rem);line-height:1;color:#fff}
.kids-page .kids .launch-price span{color:#dcece3;font-weight:700;white-space:nowrap}
@media(min-width:720px){.kids-page .kids .launch-offer{grid-template-columns:minmax(0,1fr) auto;gap:32px}.kids-page .kids .launch-price{display:grid;justify-items:end;gap:8px}}
.kids-page .kids .booking-grid{display:grid;grid-template-columns:1fr;gap:16px;margin-top:24px}
.kids-page .kids .booking-grid .card{display:flex;flex-direction:column;align-items:flex-start;padding:24px;gap:8px}
.kids-page .kids .booking-grid .card p{margin:0 0 4px}
.kids-page .kids .booking-grid .card .btn{margin-top:auto;max-width:100%;white-space:normal}
.kids-page .kids .booking-help{background:var(--cream);border-color:transparent}
.kids-page .kids .booking-note{font-size:.95rem;margin-top:16px;color:var(--ink-3)}
.kids-page .kids .wide .adults-link,.kids-page .kids .mobile-nav .adults-link{font-weight:800;color:var(--green)}
.kids-page .kids .mobile-book{display:none}
.kids-page .kids .social-inline{display:inline-flex;align-items:center;gap:8px;margin-top:16px;min-height:40px;font-size:.95rem;font-weight:700}
.kids-page .kids .social-inline .ki,.kids-page .kids .social-copy .eyebrow .ki{width:18px;height:18px}
.kids-page .kids .booking-grid .booking-meta{font-weight:800;color:var(--tc,var(--ink));font-size:.95rem;font-variant-numeric:tabular-nums;margin-top:auto}
.kids-page .kids .booking-grid .booking-meta + .btn{margin-top:8px}
.kids-page .kids .social-panel{display:grid;gap:clamp(24px,4vw,48px);align-items:center;border-radius:32px;background:var(--cream);padding:clamp(24px,4vw,48px)}
.kids-page .kids .social-copy h2{margin:8px 0 12px}
.kids-page .kids .social-copy>p:not(.eyebrow){max-width:54ch;color:var(--ink-2)}
.kids-page .kids .social-copy .eyebrow::before{display:none}
.kids-page .kids .bar .logo,.kids-page .kids .foot .logo{width:clamp(168px,21vw,248px)}
.kids-page .kids .team-feature .photo{padding:12px;background:var(--card);border-radius:32px;box-shadow:0 16px 40px rgba(35,58,53,.12)}
.kids-page .kids .team-feature .photo>img{width:100%;height:auto;display:block;border-radius:22px;aspect-ratio:1.24;object-fit:cover;object-position:center 36%}
.kids-page .kids .team-feature figcaption{display:grid;gap:2px;padding:16px 8px 4px;line-height:1.3}
.kids-page .kids .team-id strong{font-size:clamp(1.5rem,3vw,2rem);font-weight:800;letter-spacing:-.02em;color:var(--ink)}
.kids-page .kids .team-id span{font-size:.95rem;font-weight:600;color:var(--ink-2)}
.kids-page .kids .team-id{display:grid;gap:2px}
.kids-page .kids .social-copy .btn{margin-top:16px;max-width:100%;white-space:normal}
.kids-page .kids .social-ideas{list-style:none;display:grid;gap:12px;padding:0;margin:0;min-width:0}
.kids-page .kids .social-ideas li{border-radius:20px;padding:16px;display:grid;grid-template-columns:40px minmax(0,1fr);gap:16px;align-items:start;background:var(--move-bg)}
.kids-page .kids .social-ideas li:nth-child(2){background:var(--talk-bg)}
.kids-page .kids .social-ideas li:nth-child(3){background:var(--dev-bg)}
.kids-page .kids .social-ideas li>span{display:grid;place-items:center;width:40px;height:40px;border-radius:10px;background:var(--move-block);color:rgba(35,58,53,.85);font-size:.95rem;font-weight:800;font-variant-numeric:tabular-nums;transform:rotate(-4deg);box-shadow:inset 0 -4px 0 rgba(0,0,0,.08),inset 0 2px 0 rgba(255,255,255,.45)}
.kids-page .kids .social-ideas li:nth-child(2)>span{background:var(--talk-block);transform:rotate(3deg)}
.kids-page .kids .social-ideas li:nth-child(3)>span{background:var(--dev-block);transform:rotate(-2deg)}
.kids-page .kids .social-ideas h3{font-size:1.05rem;line-height:1.3;text-wrap:initial;color:var(--ink)}
.kids-page .kids .social-ideas p{font-size:.95rem;line-height:1.45;margin-top:4px;color:var(--ink-2)}
@media(min-width:760px){.kids-page .kids .social-panel{grid-template-columns:minmax(0,1.18fr) minmax(0,1fr)}}
@media(min-width:720px){.kids-page .kids .booking-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:719px){
 .kids-page .kids .mobile-book{display:grid;grid-template-columns:1fr 1fr;gap:8px;position:fixed;inset:auto 0 0;z-index:6;background:var(--paper);border-top:1px solid var(--line);padding:8px 4.5% calc(8px + env(safe-area-inset-bottom,0px));box-shadow:0 -4px 16px rgba(35,58,53,.08)}
 .kids-page .kids .mobile-book .btn{padding:8px;min-width:0;min-height:44px}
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
                <div className="photo">
                  <img
                    src="/kids-media/equipo-portada.webp"
                    width="1086"
                    height="950"
                    alt="Franco y Bárbara, equipo de Rehabilítame Kids"
                    fetchPriority="high"
                  />
                </div>
                <div className="play-blocks" aria-hidden="true">
                  <span className="block dev"><svg className="ki" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="4" width="15" height="18" rx="3"></rect><path d="M9 4V2h7v3H9m0 8 2 2 5-5"></path></svg></span>
                  <span className="block move"><svg className="ki" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="m3 20 6-6 4 2 8-9M15 7h6v6"></path><circle cx="6.5" cy="7" r="3"></circle></svg></span>
                  <span className="block talk"><svg className="ki" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-6l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"></path><path d="M21 8v9h-3v4l-5-4"></path></svg></span>
                </div>
                <figcaption>
                  <div className="team-id">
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
              <article className="card tone-1">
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
                <h2>Un espacio para entender lo que te preocupa</h2>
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
                    José Francisco Vergara 3391, oficina 202, Iquique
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
                    Cobertura en Iquique y Alto Hospicio, previa coordinación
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
                  <article className={`family-video ${video.tone}`} key={video.slug}>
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



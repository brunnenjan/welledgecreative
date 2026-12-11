/* eslint-disable @next/next/no-img-element -- photos and screenshots are pre-sized WebP files with their own srcSet. */
import Link from "next/link";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import Header from "@/components/Header";
import ProposalMotion from "../ProposalMotion";
import LivePreview from "./LivePreview";
import styles from "./kiko.module.css";

// A warm serif close to the one on kikotemaalcacao.com, with a plain sans for reading.
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--kk-serif",
});
const sans = DM_Sans({ subsets: ["latin"], variable: "--kk-sans" });

const MAIL = "jan@welledgecreative.com";
const IMG = "/proposals/kiko-temaal";

/**
 * Prices are Jan's decision. Leave a value null and the page shows no price for that package;
 * fill in a text such as "US$ 900" and it appears under the package.
 */
const PRICES: Record<"launch" | "care", string | null> = {
  launch: null,
  care: null,
};

/** Photography from kikotemaalcacao.com. */
function Img({
  name,
  widths,
  alt,
  sizes,
  w,
  h,
  className,
  priority,
}: {
  name: string;
  widths: number[];
  alt: string;
  sizes: string;
  w: number;
  h: number;
  className?: string;
  priority?: boolean;
}) {
  const largest = widths[widths.length - 1];
  return (
    <img
      className={className}
      src={`${IMG}/${name}-${widths[0]}.webp`}
      srcSet={widths.map((x) => `${IMG}/${name}-${x}.webp ${x}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      width={largest}
      height={Math.round((largest * h) / w)}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
    />
  );
}

const BUILT = [
  {
    title: "Tu logo y tus etiquetas",
    text: "Renové tu logo: el árbol de cacao y el búho, listo para la web, Instagram e impresión. Diseñé también las etiquetas de tus tres tamaños de cacao: 200 g, 400 g y 1 kg.",
  },
  {
    title: "Tu primera web",
    text: "Construí kikotemaalcacao.com: tus experiencias, tu historia y cómo reservar. Trabajamos juntos los textos y las fotos.",
  },
  {
    title: "Reservas directas",
    text: "Cada experiencia lleva a tu WhatsApp, sin intermediarios y sin comisiones.",
  },
  {
    title: "Tu página en Tripadvisor",
    text: "Te la configuré para que quienes te buscan puedan verte y dejar su opinión.",
  },
];

const NEW = [
  {
    title: "La ceremonia primero",
    text: "Quien llega ve enseguida qué es la Conexión Kakaw, cómo es en cuatro pasos, cuánto dura y cómo reservar.",
  },
  {
    title: "Todas tus experiencias",
    text: "Fuego sagrado, temazcal, baño de hierbas, masaje, taller, cocina y plantas, cada una con su botón de reserva.",
  },
  {
    title: "Programas y retiros",
    text: "El training de cacao, el curso del calendario, el curso de masaje y la peregrinación del W'ayeb, con sus detalles.",
  },
  {
    title: "Los 20 Nahuales",
    text: "Tus piedras en un círculo con sus nombres. Quien escribe su fecha de nacimiento ve su Nahual y puede pedirte la lectura de su cruz maya.",
  },
  {
    title: "Reservar en un minuto",
    text: "Experiencia, fecha, personas e idioma: el mensaje llega listo a tu WhatsApp.",
  },
  {
    title: "Tu historia y tu cacao",
    text: "Ana Navichoc, tu camino como Ajqij, el significado de Ki'Kotemaal y tu cacao para llevar a casa.",
  },
];

const LAUNCH = [
  "Revisamos juntos todos los textos, las duraciones y los significados de los Nahuales",
  "Tu web también en inglés, para quien viaja",
  "Publicada en tu dominio kikotemaalcacao.com, en lugar de la web actual",
  "Los enlaces viejos llevan a las páginas nuevas, para no perder a nadie de Google",
  "Título, descripción y textos para Google con tu nombre, tus ceremonias y San Juan La Laguna",
  "Tu ficha en Google Maps creada o mejorada, con fotos y el enlace a WhatsApp",
  "Fotos nuevas en San Juan: cuando vaya a visitarte, Songyi viene conmigo con una cámara profesional y hacemos juntos algunas fotos para la web",
  "Estadísticas simples: cuántas personas visitan tu web y cuántas te escriben",
  "Una hora juntos para enseñarte todo antes de publicar",
];

const CARE = [
  "Tres meses de soporte después de publicar: si algo técnico falla, lo arreglo sin costo",
  "Si quieres, acompañamiento mensual: cuando quieras cambiar algo, fechas, textos o fotos, yo estoy ahí y me ocupo",
  "Si prefieres no tener pago mensual: la web se queda como está, y solo cuando necesites un cambio me escribes y lo hacemos. Eso lo cobro en ese momento",
  "Si prefieres cambiar las cosas tú misma o con alguien de confianza: preparo un acceso sencillo para tu web. Es un trabajo aparte, y lo vemos juntos",
  "Tú decides cuál te queda mejor",
];

const EXTRAS = [
  {
    title: "Páginas propias para tus retiros",
    text: "Para el próximo Wayeb y la formación de facilitadoras: programa, qué incluye, preguntas frecuentes y la reserva con anticipo.",
  },
  {
    title: "Tu curso del calendario maya en línea",
    text: "El curso de los 20 Nahuales ya se puede tomar en línea. Una página de inscripción con pago lo abre a personas de todo el mundo.",
  },
  {
    title: "Tu cacao, con pago en línea",
    text: "La nueva web ya tiene un espacio para tu cacao. Si quieres venderlo también a quienes viven lejos, se le agrega el pago en línea.",
  },
];

const STEPS = [
  {
    when: "Semana 1",
    what: "Me dices qué cambiar. Corregimos textos, duraciones y Nahuales en la nueva web.",
  },
  { when: "Semana 2", what: "La versión en inglés, Google y Google Maps." },
  {
    when: "Semana 3",
    what: "Te enseño todo, y publicamos la nueva web en kikotemaalcacao.com.",
  },
  {
    when: "Después",
    what: "Tú eliges cómo seguimos: con acompañamiento mensual, sin pago mensual y con cambios solo cuando los necesites, o con un acceso propio para tu web.",
  },
];

export default function ProposalContent() {
  return (
    <>
      <Header className={styles.header} />
      <main
        lang="es"
        className={`${styles.page} ${serif.variable} ${sans.variable}`}
      >
        {/* Hero */}
        <section className={styles.hero}>
          <Img
            priority
            name="hero"
            widths={[800, 1400, 2240]}
            w={2240}
            h={1600}
            sizes="(max-aspect-ratio: 7/5) 140vh, 100vw"
            className={styles.cover}
            alt="Nana Mimi alza dos mazorcas de cacao frente al lago, en traje tradicional"
          />
          <div className={`${styles.wrap} ${styles.heroText}`}>
            <p className={styles.eyebrow}>
              Para Nana Mimi · Ki&apos;Kotemaal Kakaw
            </p>
            <h1>Una web nueva con todo lo que hablamos entonces.</h1>
            <p className={styles.lead}>
              Mimi, en agosto de 2025 renové tu logo, diseñé tus etiquetas y
              construí tu primera web. Ahora te preparé el borrador de una web
              nueva, con tus fotos, tus textos y tus piedras de los 20 Nahuales.
              Te propongo publicarla.
            </p>
            <p className={styles.signature}>Jan · Well Edge Creative</p>
          </div>
        </section>

        {/* What she already has */}
        <section className={`${styles.wrap} ${styles.section}`}>
          <div className={`${styles.head} ${styles.rise}`}>
            <p className={styles.kicker}>Lo que hice en agosto de 2025</p>
            <h2>Lo que ya tienes.</h2>
            <p>
              Tu logo, tus etiquetas, tu primera web con reservas directas por
              WhatsApp y tu página en Tripadvisor. Es la base sobre la que
              construí lo nuevo.
            </p>
          </div>
          <div className={`${styles.devices} ${styles.rise}`}>
            <figure className={styles.laptop}>
              <Img
                name="shot-desktop"
                widths={[1400, 2400]}
                w={2400}
                h={1500}
                sizes="(max-width: 900px) 100vw, 860px"
                alt="Tu web kikotemaalcacao.com en la computadora"
              />
            </figure>
            <figure className={styles.phone}>
              <Img
                name="shot-mobile"
                widths={[600, 1170]}
                w={1170}
                h={2532}
                sizes="240px"
                alt="Tu web en el celular"
              />
            </figure>
          </div>
          <ul className={styles.built}>
            {BUILT.map((b) => (
              <li key={b.title} className={styles.rise}>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* The new website */}
        <section className={styles.cream} aria-labelledby="preview">
          <div className={`${styles.wrap} ${styles.section}`}>
            <div className={`${styles.head} ${styles.rise}`}>
              <p className={styles.kicker}>Tu nueva web</p>
              <h2 id="preview">Ya existe. Pruébala aquí mismo.</h2>
              <p>
                Una web tranquila, en español, que invita a vivir una ceremonia
                de cacao contigo. Todo lo que ves está hecho con tus propias
                fotos, tus textos y tus piedras talladas.
              </p>
              <Link
                href="/en/proposals/kiko-temaal/web"
                className={styles.previewCta}
              >
                Abrir tu nueva web
              </Link>
            </div>
            <LivePreview />
            <ul className={styles.previewList}>
              {NEW.map((n) => (
                <li key={n.title} className={styles.rise}>
                  <strong>{n.title}</strong>
                  {n.text}
                </li>
              ))}
            </ul>
            <div className={`${styles.devices} ${styles.rise}`}>
              <figure className={styles.laptop}>
                <Img
                  name="new-nahuales"
                  widths={[1400, 2160]}
                  w={2160}
                  h={1350}
                  sizes="(max-width: 900px) 100vw, 860px"
                  alt="Los 20 Nahuales en un círculo con tus piedras, y la fecha de nacimiento para descubrir el propio"
                />
              </figure>
              <figure className={styles.phone}>
                <Img
                  name="new-mobile-nahual"
                  widths={[600, 1170]}
                  w={1170}
                  h={2532}
                  sizes="240px"
                  alt="Los Nahuales en el celular, con los nombres para tocar"
                />
              </figure>
            </div>
            <p className={styles.previewNote}>
              Es un borrador: los textos, las duraciones y los significados de
              los Nahuales los revisamos juntos.
            </p>
          </div>
        </section>

        {/* What improves */}
        <section
          className={`${styles.wrap} ${styles.section}`}
          aria-labelledby="compare"
        >
          <div className={`${styles.head} ${styles.rise}`}>
            <p className={styles.kicker}>Con la nueva web</p>
            <h2 id="compare">Lo que mejora para ti</h2>
          </div>
          <ul className={`${styles.improve} ${styles.rise}`}>
            <li key="0">Quien te encuentra, te escribe con un solo toque</li>
            <li key="1">Sin fechas viejas: siempre al día</li>
            <li key="2">
              Todas tus ceremonias en un solo lugar, con tus fotos
            </li>
            <li key="3">Se ve bien en el celular</li>
            <li key="4">Se abre rápido, también con poca señal</li>
            <li key="5">En español y en inglés, para quien viaja</li>
            <li key="6">Más fácil de encontrar en Google</li>
          </ul>
        </section>

        {/* Photo band */}
        <div className={styles.band} aria-hidden="true">
          <Img
            name="drum"
            widths={[800]}
            w={1200}
            h={1600}
            sizes="25vw"
            alt=""
          />
          <Img
            name="fire"
            widths={[800]}
            w={1200}
            h={1600}
            sizes="25vw"
            alt=""
          />
          <Img
            name="grinding"
            widths={[480]}
            w={480}
            h={856}
            sizes="25vw"
            alt=""
          />
          <Img
            name="temazcal"
            widths={[800]}
            w={1400}
            h={1867}
            sizes="25vw"
            alt=""
          />
        </div>

        {/* Packages */}
        <section
          className={`${styles.wrap} ${styles.section}`}
          aria-labelledby="packages"
        >
          <div className={`${styles.head} ${styles.rise}`}>
            <p className={styles.kicker}>Lo que te propongo</p>
            <h2 id="packages">Dos pasos, y lo demás cuando tú quieras.</h2>
            <p>
              La web nueva ya está hecha en borrador. Lo que falta es revisarla
              contigo y ponerla en tu dominio. Es un proyecto de trabajo y
              quiero que sea accesible para ti: te propongo un precio especial,
              que vemos juntos con calma.
            </p>
          </div>
          <div className={styles.packages}>
            <article
              className={`${styles.package} ${styles.primaryPkg} ${styles.rise}`}
            >
              <p className={styles.pkgTag}>01 · Una vez · unas 3 semanas</p>
              <h3>Publicar tu nueva web</h3>
              <p className={styles.pkgLead}>
                La nueva web, revisada contigo, en dos idiomas y en tu dominio,
                lista para que te escriban.
              </p>
              <ul>
                {LAUNCH.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              {PRICES.launch && <p className={styles.price}>{PRICES.launch}</p>}
            </article>
            <article className={`${styles.package} ${styles.rise}`}>
              <p className={styles.pkgTag}>
                02 · Después de publicar · tú decides
              </p>
              <h3>Cuidar tu web, como tú prefieras</h3>
              <p className={styles.pkgLead}>
                Tú te ocupas de tus ceremonias. Yo estoy cuando me necesites.
              </p>
              <ul>
                {CARE.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              {PRICES.care && <p className={styles.price}>{PRICES.care}</p>}
            </article>
          </div>

          <div className={`${styles.extrasHead} ${styles.rise}`}>
            <h3>Más adelante, si lo deseas</h3>
            <p>
              Ideas para crecer. Cada una se ve por separado, sin compromiso.
            </p>
          </div>
          <ul className={styles.extras}>
            {EXTRAS.map((e) => (
              <li key={e.title} className={styles.rise}>
                <h4>{e.title}</h4>
                <p>{e.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Timeline */}
        <section className={styles.cream} aria-labelledby="steps">
          <div className={`${styles.wrap} ${styles.section}`}>
            <div className={`${styles.head} ${styles.rise}`}>
              <p className={styles.kicker}>Cómo seguimos</p>
              <h2 id="steps">En tres semanas, tu web lista.</h2>
            </div>
            <ol className={styles.steps}>
              {STEPS.map((s) => (
                <li key={s.when} className={styles.rise}>
                  <strong>{s.when}</strong>
                  <p>{s.what}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Close */}
        <section className={styles.close}>
          <div className={`${styles.wrap} ${styles.closeText}`}>
            <img
              className={styles.closeLogo}
              src={`${IMG}/logo-600.webp`}
              alt="Logo Ki'Kotemaal Kakaw"
              width={600}
              height={600}
              loading="lazy"
            />
            <h2>¿Publicamos tu nueva web?</h2>
            <p>
              Abre el borrador, míralo con calma y dime qué te gusta y qué
              cambiarías. Con tu sí, en tres semanas está en
              kikotemaalcacao.com. Es un proyecto de trabajo y quiero que sea
              accesible para ti: te propongo un precio especial, y la forma de
              pago la acordamos juntos antes de empezar.
            </p>
            <div className={styles.sign}>
              <img
                src="/assets/profile/profile-jan-2026-v3.webp"
                alt="Jan"
                width={1254}
                height={1254}
                loading="lazy"
              />
              <p>
                <span>Jan</span>
                Well Edge Creative
              </p>
            </div>
            <a
              className={styles.primary}
              href={`https://wa.me/4915789150323?text=${encodeURIComponent("Hola Jan, vi la propuesta de la web nueva para Ki'Kotemaal.")}`}
            >
              Escríbeme por WhatsApp
            </a>
            <p className={styles.mail}>{MAIL}</p>
          </div>
        </section>
        <p className={styles.credit}>
          Propuesta privada para Nana Mimi. Fotos de kikotemaalcacao.com y de tu
          archivo.
        </p>
      </main>
      <ProposalMotion selector={`.${styles.rise}`} />
    </>
  );
}

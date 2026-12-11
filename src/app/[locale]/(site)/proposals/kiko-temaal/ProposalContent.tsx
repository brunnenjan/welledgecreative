/* eslint-disable @next/next/no-img-element -- photos and screenshots are pre-sized WebP files with their own srcSet. */
import Link from "next/link";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import Header from "@/components/Header";
import ProposalMotion from "../ProposalMotion";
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
    title: "Tu logo renovado",
    text: "Ki'Kotemaal Kakaw: el árbol de cacao y el búho, listo para la web, Instagram e impresión.",
  },
  {
    title: "Tus 10 experiencias",
    text: "De la ceremonia de cacao y el fuego sagrado al temazcal, los cursos y la formación de facilitadoras, cada una con su descripción, duración e idiomas.",
  },
  {
    title: "Tu historia",
    text: "Desde tu bisabuela Ana Navichoc y “el lugar de los árboles de cacao” hasta tu camino como Aj'qij.",
  },
  {
    title: "Reservas directas",
    text: "Cada experiencia lleva a tu WhatsApp, sin intermediarios y sin comisiones.",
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

// Left: checked on kikotemaalcacao.com on 10 December 2026. Right: the draft of the new website.
const COMPARE: [string, string][] = [
  [
    "El botón de la ceremonia de cacao no lleva a ningún lado.",
    "Cada botón abre tu WhatsApp con un mensaje listo.",
  ],
  [
    "Las fechas anunciadas ya pasaron.",
    "Sin fechas viejas: cada persona pide el día que le queda bien.",
  ],
  [
    "Páginas de prueba con texto de ejemplo y una dirección inventada.",
    "Solo tus páginas, con tu dirección en San Juan La Laguna.",
  ],
  ["Solo en inglés.", "En español. El inglés lo agregamos en el primer paso."],
  [
    "En Google se llama “Home - kikotemaalcacao.com”.",
    "Título y descripción con Ki'Kotemaal Kakaw, Nana Mimi y la ceremonia de cacao.",
  ],
  [
    "Unos 12 MB al abrir la página.",
    "Unos 2,5 MB al abrir: carga rápido también con poca señal.",
  ],
];

const LAUNCH = [
  "Revisamos juntos todos los textos, las duraciones y los significados de los Nahuales",
  "Tu web también en inglés, para quien viaja",
  "Publicada en tu dominio kikotemaalcacao.com, en lugar de la web actual",
  "Los enlaces viejos llevan a las páginas nuevas, para no perder a nadie de Google",
  "Título, descripción y textos para Google con tu nombre, tus ceremonias y San Juan La Laguna",
  "Tu ficha en Google Maps creada o mejorada, con fotos y el enlace a WhatsApp",
  "Estadísticas simples: cuántas personas visitan tu web y cuántas te escriben",
  "Una hora juntos para enseñarte todo antes de publicar",
];

const CARE = [
  "Tres meses de soporte después de publicar: si algo técnico falla, lo arreglo sin costo",
  "Después, me mandas un audio o un mensaje por WhatsApp con tus nuevas fechas, textos o fotos, y yo los pongo en la web",
  "Pagas solo cuando necesitas un cambio. Sin pago mensual y sin compromiso",
  "Si una persona voluntaria te ayuda, le explico cómo cambiar la web",
];

const EXTRAS = [
  {
    title: "Película y fotos con Luca y Clemens",
    text: "Mis compañeros de One Last Good Idea filman con dron y cámara: el lago, el fuego, el cacao en tus manos. Un video corto dice en segundos lo que un texto no puede.",
    link: { href: "/en/film", label: "Ver su trabajo" },
  },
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
    what: "Cuando necesites un cambio, me mandas las novedades y yo me encargo. Sin pago mensual.",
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
            <h1>Que cada persona que te busca encuentre su ceremonia.</h1>
            <p className={styles.lead}>
              Mimi, cuando estuve contigo en San Juan construimos tu web y
              renovamos tu logo en dos semanas, como voluntario y con mucho
              cariño. Ahora te preparé algo más: el borrador de una web nueva,
              con tus fotos, tus textos y tus piedras de los 20 Nahuales. Te
              propongo publicarla, para que trabaje para ti cada día, también
              mientras tú estás en el fuego o en el temazcal.
            </p>
            <p className={styles.signature}>Jan · Well Edge Creative</p>
          </div>
        </section>

        {/* What she already has */}
        <section className={`${styles.wrap} ${styles.section}`}>
          <div className={`${styles.head} ${styles.rise}`}>
            <p className={styles.kicker}>Lo que ya tienes</p>
            <h2>Tu medicina ya tiene su casa en internet.</h2>
            <p>
              La base está: tu logo, tus experiencias y tu historia en una sola
              página, con reservas directas por WhatsApp. Esto es lo que
              construimos juntos.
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
              <h2 id="preview">Ya existe. Puedes abrirla y probarla.</h2>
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
            <div className={`${styles.devices} ${styles.rise}`}>
              <figure className={styles.laptop}>
                <Img
                  name="new-desktop"
                  widths={[1400, 2160]}
                  w={2160}
                  h={1350}
                  sizes="(max-width: 900px) 100vw, 860px"
                  alt="Tu nueva web en la computadora: Ceremonia de cacao con Nana Mimi"
                />
              </figure>
              <figure className={styles.phone}>
                <Img
                  name="new-mobile"
                  widths={[600, 1170]}
                  w={1170}
                  h={2532}
                  sizes="240px"
                  alt="Tu nueva web en el celular"
                />
              </figure>
            </div>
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

        {/* Before and after */}
        <section
          className={`${styles.wrap} ${styles.section}`}
          aria-labelledby="compare"
        >
          <div className={`${styles.head} ${styles.rise}`}>
            <p className={styles.kicker}>Hoy y con la nueva web</p>
            <h2 id="compare">Lo que hoy le falta, resuelto.</h2>
            <p>
              Revisé tu web actual el 10 de diciembre de 2026, en la computadora
              y en el celular. Cada punto puede hacer que alguien que te busca
              no llegue a escribirte. La nueva web los resuelve todos.
            </p>
          </div>
          <div
            className={styles.compare}
            role="table"
            aria-label="Tu web hoy y la nueva web"
          >
            <div className={styles.compareHead} role="row">
              <span role="columnheader">Tu web hoy</span>
              <span role="columnheader">La nueva web</span>
            </div>
            {COMPARE.map(([before, after]) => (
              <div
                key={before}
                className={`${styles.compareRow} ${styles.rise}`}
                role="row"
              >
                <p role="cell">{before}</p>
                <p role="cell">{after}</p>
              </div>
            ))}
          </div>
          <div className={styles.proofs}>
            <figure className={`${styles.proof} ${styles.rise}`}>
              <Img
                name="shot-date"
                widths={[1400, 2400]}
                w={2400}
                h={1267}
                sizes="(max-width: 980px) 100vw, 580px"
                alt="La ceremonia de cacao en tu web actual: próxima fecha 27 de diciembre de 2025, y el botón Book now"
              />
              <figcaption>
                Tu web hoy: una fecha de hace un año y un botón que no lleva a
                ningún lado.
              </figcaption>
            </figure>
            <figure className={`${styles.proof} ${styles.rise}`}>
              <Img
                name="shot-about"
                widths={[1400]}
                w={1400}
                h={875}
                sizes="(max-width: 980px) 100vw, 580px"
                alt="La página About de tu web actual con el texto de ejemplo de la plantilla"
              />
              <figcaption>
                kikotemaalcacao.com/about: todavía la página de ejemplo de la
                plantilla.
              </figcaption>
            </figure>
          </div>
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
            <p className={styles.kicker}>Mi propuesta</p>
            <h2 id="packages">Dos pasos, y lo demás cuando tú quieras.</h2>
            <p>
              La web nueva ya está hecha en borrador. Lo que falta es revisarla
              contigo y ponerla en tu dominio.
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
                02 · Cuando lo necesites · sin pago mensual
              </p>
              <h3>Cambios por pedido</h3>
              <p className={styles.pkgLead}>
                Tú te ocupas de tus ceremonias. Yo me ocupo de que la web esté
                al día.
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
                {e.link && (
                  <Link href={e.link.href} className={styles.textLink}>
                    {e.link.label}
                  </Link>
                )}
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

        {/* Why Jan */}
        <section className={`${styles.wrap} ${styles.section}`}>
          <div className={`${styles.why} ${styles.rise}`}>
            <Img
              name="ceremony"
              widths={[800, 1200]}
              w={1200}
              h={1600}
              sizes="(max-width: 900px) 100vw, 460px"
              alt="Nana Mimi sirve cacao a un grupo en una ceremonia al aire libre"
            />
            <div>
              <p className={styles.kicker}>Por qué conmigo</p>
              <h2>Ya conozco tu web por dentro, y tu historia.</h2>
              <p>
                Construí tu web, conozco cada página y cada foto. No hay que
                empezar de cero ni explicarle todo a alguien nuevo.
              </p>
              <p>
                Soy Jan, fundador de Well Edge Creative. Hago marcas y webs para
                retiros, centros de yoga y pequeños hoteles, por ejemplo para
                Vietnam Detox, un retiro de ayuno guiado.
              </p>
            </div>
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
              kikotemaalcacao.com. El precio y la forma de pago los acordamos
              juntos antes de empezar.
            </p>
            <div className={styles.sign}>
              <img
                src="/assets/profile/profile-jan-2026-v3.webp"
                alt="Jan Brunnenkant"
                width={1254}
                height={1254}
                loading="lazy"
              />
              <p>
                <span>Jan Brunnenkant</span>
                Well Edge Creative
              </p>
            </div>
            <a
              className={styles.primary}
              href={`mailto:${MAIL}?subject=${encodeURIComponent("Ki'Kotemaal Kakaw × Well Edge Creative")}`}
            >
              Escribirle a Jan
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

"use client";
/* eslint-disable @next/next/no-img-element -- pre-sized WebP files with their own srcSet. */

import Link from "next/link";
import {
  type CSSProperties,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  ASSETS,
  BENEFITS,
  DIMS,
  FOCUS,
  BOOKABLE,
  FAQ,
  GALLERY,
  REVIEWS,
  SOURCES,
  type Review,
  NAHUALES,
  PROGRAMS,
  SESSIONS,
  STEPS,
  nahualOf,
  wa,
} from "./data";
import s from "./web.module.css";

/**
 * The new Ki'Kotemaal Kakaw website (draft, December 2026). A calm, complete site whose first job is
 * to make booking a cacao ceremony with Nana Mimi easy: the ceremony first, what happens and the
 * practical facts, then her other sessions, her programs and retreats, the twenty Nahuales on her
 * carved stones, her story, questions and a booking form that ends in her WhatsApp.
 */

const LARGE = [
  "cooking",
  "garden-yoga",
  "group-fire",
  "herbal-tub",
  "lake-raise",
  "temazcal",
  "yurt-group",
];
const SMALL = ["beans", "grinding"];
const widthsOf = (name: string) =>
  SMALL.includes(name)
    ? [640]
    : LARGE.includes(name)
      ? [640, 1280, 2000]
      : [640, 1280];

function Img({
  name,
  alt,
  sizes,
  className,
  eager,
  style,
}: {
  name: string;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
  style?: CSSProperties;
}) {
  const widths = widthsOf(name);
  return (
    <img
      className={className}
      width={DIMS[name]?.[0]}
      height={DIMS[name]?.[1]}
      style={
        FOCUS[name] || style
          ? { objectPosition: FOCUS[name], ...style }
          : undefined
      }
      src={`${ASSETS}/${name}-${widths[Math.min(1, widths.length - 1)]}.webp`}
      srcSet={widths.map((x) => `${ASSETS}/${name}-${x}.webp ${x}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

/** Adds the "seen" class once an element scrolls into view, for a gentle fade-in. */
function useReveal(root: RefObject<HTMLElement | null>, className: string) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add(className);
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    el.querySelectorAll("[data-reveal]").forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [root, className]);
}

const todayIso = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const niceDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("es", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
const stone = (i: number) => `${ASSETS}/nahual/${i + 1}.webp`;

const OTHERS = SESSIONS.filter((x) => x.id !== "conexion");

const EXCERPT = 230;
function excerptOf(text: string) {
  const flat = text.replace(/\s+/g, " ").trim();
  if (flat.length <= EXCERPT + 40) return null;
  const cut = flat.slice(0, EXCERPT);
  const sentence = Math.max(
    cut.lastIndexOf(". "),
    cut.lastIndexOf("! "),
    cut.lastIndexOf("? "),
  );
  if (sentence > 110) return `${cut.slice(0, sentence + 1)} …`;
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:!¡¿?\s]+$/, "")}…`;
}

function ReviewCard({ r }: { r: Review }) {
  const [open, setOpen] = useState(false);
  const short = excerptOf(r.text);
  const paragraphs = r.text.split("\n").filter(Boolean);
  return (
    <li className={s.review}>
      <p className={s.stars} aria-label="5 estrellas">
        ★★★★★
      </p>
      {r.title && <h3 lang={r.lang}>{r.title}</h3>}
      <blockquote lang={r.lang}>
        {short && !open ? (
          <p>{short}</p>
        ) : (
          paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)
        )}
      </blockquote>
      {short && (
        <button
          type="button"
          className={s.more}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Ver menos" : "Ver más"}
        </button>
      )}
      <p className={s.reviewer}>
        {r.name}
        {r.when ? ` · ${r.when}` : ""}
      </p>
    </li>
  );
}

function Reviews() {
  const [src, setSrc] = useState<"google" | "tripadvisor">("google");
  const meta = SOURCES[src];
  return (
    <>
      <div
        className={s.reviewTabs}
        role="group"
        aria-label="Fuente de las opiniones"
      >
        {(Object.keys(SOURCES) as (keyof typeof SOURCES)[]).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={src === k}
            onClick={() => setSrc(k)}
          >
            <span aria-hidden="true">★ </span>
            {SOURCES[k].rating} en {SOURCES[k].label}
            <small>{SOURCES[k].count} opiniones</small>
          </button>
        ))}
      </div>
      <ul className={s.reviewList}>
        {REVIEWS[src].map((r) => (
          <ReviewCard key={src + r.name} r={r} />
        ))}
      </ul>
      <p className={s.reviewsMore}>
        <a href={meta.url} target="_blank" rel="noopener noreferrer">
          Ver las {meta.count} opiniones en {meta.label}
        </a>
      </p>
    </>
  );
}

export default function WebContent({ fonts }: { fonts: string }) {
  const pageRef = useRef<HTMLDivElement>(null);
  useReveal(pageRef as RefObject<HTMLElement | null>, s.seen);

  // Booking: the choices become one WhatsApp message.
  const [pick, setPick] = useState(BOOKABLE[0].id);
  const [date, setDate] = useState("");
  const [people, setPeople] = useState(1);
  const [lang, setLang] = useState("español");
  const [name, setName] = useState("");
  const chosen = BOOKABLE.find((e) => e.id === pick) ?? BOOKABLE[0];
  const message = [
    `Hola Nana Mimi, quiero reservar: ${chosen.name}.`,
    date
      ? `Fecha que me gustaría: ${niceDate(date)}.`
      : "Todavía no tengo fecha, ¿qué días tienes?",
    `Personas: ${people}. Idioma: ${lang}.`,
    name ? `Mi nombre es ${name}.` : "",
  ]
    .filter(Boolean)
    .join(" ");

  // Today's Nahual and the finder, computed in the browser so the date is the visitor's own.
  const [today, setToday] = useState<{
    iso: string;
    number: number;
    index: number;
  } | null>(null);
  useEffect(() => {
    const iso = todayIso();
    setToday({ iso, ...nahualOf(iso) });
  }, []);
  const [birth, setBirth] = useState("");
  const mine = birth ? nahualOf(birth) : null;
  const [open, setOpen] = useState<number | null>(null);
  const shown = open ?? mine?.index ?? today?.index ?? 0;

  // The circle turns so the chosen stone sits at the top, always the short way round.
  const [spin, setSpin] = useState(0);
  useEffect(() => {
    setSpin((prev) => {
      const target = -shown * 18;
      const delta = ((((target - prev) % 360) + 540) % 360) - 180;
      return prev + delta;
    });
  }, [shown]);

  // The phone bar steps aside while the opening, the booking form or the footer is on screen.
  const [barHidden, setBarHidden] = useState(false);
  useEffect(() => {
    const targets = ["inicio", "reservar", "pie"]
      .map((id) => document.getElementById(id))
      .filter((x): x is HTMLElement => !!x);
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) =>
        e.isIntersecting ? seen.add(e.target) : seen.delete(e.target),
      );
      setBarHidden(seen.size > 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  const book = (id: string) => {
    setPick(id);
    document
      .getElementById("reservar")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={pageRef} className={`${s.page} ${fonts}`} lang="es">
      <p className={s.draft}>
        Borrador de la nueva web, por Well Edge Creative ·{" "}
        <Link href="/en/proposals/kiko-temaal" target="_top">
          Ver la propuesta
        </Link>
      </p>

      <header className={s.top}>
        <a href="#inicio" className={s.brand}>
          <img src={`${ASSETS}/emblem.webp`} alt="" width={46} height={36} />
          <span>Ki&apos;Kotemaal Kakaw</span>
        </a>
        <nav aria-label="Secciones">
          <a href="#ceremonia">La ceremonia</a>
          <a href="#experiencias">Experiencias</a>
          <a href="#programas">Programas y retiros</a>
          <a href="#nahuales">Nahuales</a>
          <a href="#mimi">Nana Mimi</a>
        </nav>
        <a href="#reservar" className={s.topCta}>
          Reservar
        </a>
      </header>

      <main>
        {/* Hero */}
        <section id="inicio" className={s.hero} aria-labelledby="hero-title">
          <Img
            eager
            name="lake-raise"
            className={s.heroImg}
            sizes="100vw"
            alt="Nana Mimi alza dos mazorcas de cacao frente al lago Atitlán"
          />
          <div className={`${s.wrap} ${s.heroBody}`}>
            <p className={s.heroKicker}>
              Bienvenidos · San Juan La Laguna · Lago Atitlán
            </p>
            <h1 id="hero-title">Ceremonia de cacao con Nana Mimi</h1>
            <p className={s.heroLead}>
              Cacao ceremonial hecho a mano, con la sabiduría que Nana Mimi
              heredó de su bisabuela. Para soltar, sanar y abrir el corazón.
            </p>
            <div className={s.heroActions}>
              <button
                type="button"
                className={s.cta}
                onClick={() => book("conexion")}
              >
                Reservar mi ceremonia
              </button>
              <a href="#ceremonia" className={s.ghost}>
                Cómo es la ceremonia
              </a>
            </div>
          </div>
          <ul className={s.heroFacts} aria-label="En breve">
            <li>
              <strong>~2 horas</strong>
              <span>Duración</span>
            </li>
            <li>
              <strong>Español e inglés</strong>
              <span>Idiomas</span>
            </li>
            <li>
              <strong>Tú eliges el día</strong>
              <span>Privada o en grupo</span>
            </li>
            <li>
              <strong>Por WhatsApp</strong>
              <span>Respuesta de Nana Mimi</span>
            </li>
          </ul>
        </section>

        {/* Welcome */}
        <section className={s.welcome} aria-label="Bienvenida">
          <div className={`${s.wrap} ${s.welcomeInner}`} data-reveal>
            <img
              src={`${ASSETS}/emblem.webp`}
              alt=""
              width={500}
              height={390}
              loading="lazy"
            />
            <p>
              <strong>Ki&apos;Kotemaal</strong> es la felicidad, la alegría y la
              esencia del amor. Te esperamos en el círculo, con una taza de
              cacao y el corazón abierto.
            </p>
            <Img
              name="lake-pods"
              alt="Nana Mimi sentada en el lago con mazorcas de cacao y flores"
              sizes="140px"
              className={s.welcomePhoto}
            />
          </div>
        </section>

        {/* The ceremony */}
        <section
          id="ceremonia"
          className={s.section}
          aria-labelledby="cer-title"
        >
          <div className={`${s.wrap} ${s.split}`}>
            <div className={s.splitImg} data-reveal>
              <Img
                name="serving"
                alt="Nana Mimi sirve cacao a un círculo de personas al aire libre"
                sizes="(max-width: 900px) 100vw, 560px"
              />
            </div>
            <div data-reveal>
              <p className={s.eyebrow}>La ceremonia</p>
              <h2 id="cer-title">Conexión Kakaw</h2>
              <p className={s.lead}>
                El cacao es la medicina de la dulzura: nos ayuda a soltar el
                estrés, a sostener los duelos y a encontrar el balance en el
                cuerpo y en las emociones.
              </p>
              <p>
                Cada conexión es diferente, porque sigue la energía del día en
                el calendario maya. La puedes vivir sola o solo, en pareja, con
                amigos o en grupo.
              </p>
              <ul className={s.checks}>
                {BENEFITS.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <button
                type="button"
                className={s.cta}
                onClick={() => book("conexion")}
              >
                Reservar Conexión Kakaw
              </button>
            </div>
          </div>

          <div className={s.wrap}>
            <h3 className={s.subhead} data-reveal>
              Así es tu ceremonia
            </h3>
            <ol className={s.steps}>
              {STEPS.map((x, i) => (
                <li
                  key={x.title}
                  data-reveal
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <Img
                    name={x.img}
                    alt=""
                    sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 300px"
                  />
                  <span className={s.stepNum}>{i + 1}</span>
                  <h4>{x.title}</h4>
                  <p>{x.text}</p>
                </li>
              ))}
            </ol>

            <div className={s.info} data-reveal>
              <dl>
                <div>
                  <dt>Duración</dt>
                  <dd>Unas 2 horas</dd>
                </div>
                <div>
                  <dt>Dónde</dt>
                  <dd>San Juan La Laguna, lago Atitlán</dd>
                </div>
                <div>
                  <dt>Idiomas</dt>
                  <dd>Español e inglés</dd>
                </div>
                <div>
                  <dt>Para</dt>
                  <dd>Individual, pareja o grupo</dd>
                </div>
                <div>
                  <dt>El cacao</dt>
                  <dd>Hecho a mano, sin nada agregado</dd>
                </div>
                <div>
                  <dt>Precio</dt>
                  <dd>Por WhatsApp, según el grupo</dd>
                </div>
              </dl>
              <button
                type="button"
                className={s.cta}
                onClick={() => book("conexion")}
              >
                Elegir mi fecha
              </button>
            </div>
          </div>
        </section>

        {/* Other sessions */}
        <section
          id="experiencias"
          className={`${s.section} ${s.sand}`}
          aria-labelledby="exp-title"
        >
          <div className={s.wrap}>
            <div className={s.head} data-reveal>
              <p className={s.eyebrow}>Más experiencias</p>
              <h2 id="exp-title">Fuego, agua, tierra y plantas</h2>
              <p>
                Ceremonias y sesiones que puedes reservar en privado, el día que
                te quede bien.
              </p>
            </div>
            <ul className={s.cards}>
              {OTHERS.map((x) => (
                <li key={x.id} className={s.card} data-reveal>
                  <Img
                    name={x.img}
                    alt=""
                    sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 380px"
                  />
                  <div>
                    <p className={s.cardLine}>{x.line}</p>
                    <h3>{x.name}</h3>
                    <p>{x.text}</p>
                    <div className={s.cardFoot}>
                      <span>{x.duration}</span>
                      <button type="button" onClick={() => book(x.id)}>
                        Reservar
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Programs and retreats */}
        <section
          id="programas"
          className={`${s.section} ${s.dark}`}
          aria-labelledby="prog-title"
        >
          <div className={s.wrap}>
            <div className={s.head} data-reveal>
              <p className={s.eyebrow}>Programas y retiros</p>
              <h2 id="prog-title">Para ir más profundo</h2>
              <p>
                Formaciones, cursos y la peregrinación del Año Nuevo Maya, en
                grupos pequeños y guiados por Nana Mimi.
              </p>
            </div>
            <ul className={s.programs}>
              {PROGRAMS.map((p) => (
                <li key={p.id} className={s.program} data-reveal>
                  <Img
                    name={p.img}
                    alt=""
                    sizes="(max-width: 900px) 100vw, 560px"
                  />
                  <div className={s.programBody}>
                    <p className={s.kicker}>{p.kicker}</p>
                    <h3>{p.name}</h3>
                    <p className={s.programLead}>{p.lead}</p>
                    <details>
                      <summary>Ver detalles</summary>
                      <p>{p.text}</p>
                      <dl className={s.facts}>
                        {p.facts.map(([k, v]) => (
                          <div key={k}>
                            <dt>{k}</dt>
                            <dd>{v}</dd>
                          </div>
                        ))}
                      </dl>
                      <p className={s.learnTitle}>Lo que aprendes y vives</p>
                      <ul className={s.learn}>
                        {p.learn.map((l) => (
                          <li key={l}>{l}</li>
                        ))}
                      </ul>
                    </details>
                    <div className={s.programActions}>
                      <a
                        className={s.cta}
                        href={wa(`Hola Nana Mimi. ${p.cta}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Pedir información
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* The twenty Nahuales: Nana Mimi's stones in a circle, the chosen one in the middle */}
        <section
          id="nahuales"
          className={`${s.section} ${s.nahuales}`}
          aria-labelledby="nah-title"
        >
          <div className={`${s.wrap} ${s.nahGrid}`}>
            <div className={s.nahText}>
              <p className={s.eyebrow}>El calendario sagrado</p>
              <h2 id="nah-title">Los 20 Nahuales</h2>
              <p>
                El calendario maya tiene 20 días, y cada uno lo guía la energía
                de un nahual. El nahual del día en que naciste es tu guía
                espiritual. Estas son las piedras talladas de Nana Mimi.
              </p>

              <div className={s.finder}>
                <label className={s.field}>
                  <span>¿Qué día naciste?</span>
                  <input
                    type="date"
                    value={birth}
                    max={today?.iso}
                    onChange={(e) => {
                      setBirth(e.target.value);
                      setOpen(null);
                    }}
                  />
                </label>
                {today && (
                  <p className={s.today}>
                    Hoy, {niceDate(today.iso)}, es{" "}
                    <button type="button" onClick={() => setOpen(today.index)}>
                      {today.number} {NAHUALES[today.index].name}
                    </button>
                    .
                  </p>
                )}
              </div>

              <div className={s.detail} aria-live="polite">
                <p className={s.detailTag}>
                  {mine && open === null
                    ? `Tu nahual: ${mine.number} ${NAHUALES[shown].name}`
                    : open === null && today
                      ? `Nahual de hoy: ${today.number} ${NAHUALES[shown].name}`
                      : `Nahual ${shown + 1} de 20`}
                </p>
                <h3>{NAHUALES[shown].name}</h3>
                <p className={s.sign}>{NAHUALES[shown].sign}</p>
                <p>{NAHUALES[shown].text}</p>
                {mine && open === null ? (
                  <a
                    className={s.cta}
                    href={wa(
                      `Hola Nana Mimi, nací el ${niceDate(birth)} y mi nahual es ${mine.number} ${NAHUALES[mine.index].name}. Me gustaría la lectura de mi cruz maya.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Pedir la lectura de mi cruz maya
                  </a>
                ) : mine ? (
                  <button
                    type="button"
                    className={s.backBtn}
                    onClick={() => setOpen(null)}
                  >
                    Volver a mi nahual, {mine.number}{" "}
                    {NAHUALES[mine.index].name}
                  </button>
                ) : (
                  <p className={s.small}>
                    Escribe tu fecha de nacimiento para ver tu nahual. Tu cruz
                    maya completa te la lee Nana Mimi.
                  </p>
                )}
              </div>
            </div>

            <div className={s.circleCol}>
              <div className={s.circle}>
                <ul
                  className={s.ring}
                  style={{ transform: `rotate(${spin}deg)` }}
                  aria-label="Los 20 Nahuales: elige uno"
                >
                  {NAHUALES.map((n, i) => (
                    <li
                      key={n.name}
                      style={{
                        transform: `rotate(${i * 18}deg) translateY(calc(var(--r) * -1)) rotate(${-i * 18 - spin}deg)`,
                      }}
                    >
                      <button
                        type="button"
                        className={`${i === shown ? s.stoneOn : ""} ${mine?.index === i ? s.stoneMine : ""}`}
                        aria-pressed={i === shown}
                        aria-label={`${i + 1}. ${n.name}, ${n.sign}`}
                        title={`${n.name} · ${n.sign}`}
                        onClick={() => setOpen(i)}
                      >
                        <img src={stone(i)} alt="" loading="lazy" />
                        <span className={s.stoneLabel} aria-hidden="true">
                          {n.name}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
                <div className={s.hub} aria-hidden="true">
                  <img src={stone(shown)} alt="" key={shown} />
                  <span>{shown + 1} / 20</span>
                  <strong>{NAHUALES[shown].name}</strong>
                  <em>{NAHUALES[shown].sign}</em>
                </div>
              </div>
              <p className={s.hint}>
                Toca una piedra para ver su nombre y su significado.
              </p>
              <ul className={s.chips} aria-hidden="true">
                {NAHUALES.map((n, i) => (
                  <li key={n.name}>
                    <button
                      type="button"
                      tabIndex={-1}
                      className={i === shown ? s.chipOn : undefined}
                      onClick={() => setOpen(i)}
                    >
                      <img src={stone(i)} alt="" loading="lazy" />
                      {n.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Nana Mimi */}
        <section
          id="mimi"
          className={`${s.section} ${s.sand}`}
          aria-labelledby="mimi-title"
        >
          <div className={`${s.wrap} ${s.split}`}>
            <div className={s.splitImg} data-reveal>
              <Img
                name="drum-smoke"
                alt="Nana Mimi con su tambor junto al fuego"
                sizes="(max-width: 900px) 100vw, 560px"
              />
            </div>
            <div data-reveal>
              <p className={s.eyebrow}>Nana Mimi · Ajqij</p>
              <h2 id="mimi-title">Una medicina que viene de su bisabuela</h2>
              <p className={s.lead}>
                Siento que la sabiduría de mis abuelos me acompaña en cada
                conexión que hago con el cacao.
              </p>
              <p>
                Hace 130 años, su bisabuela Ana Navichoc llegó de Chicacao a San
                Juan La Laguna. Era chocolatera y para ella el cacao era una
                gran medicina: con él ayudaba a las mujeres a dar a luz y curaba
                enfermedades de la piel. Pasó su sabiduría a sus hijas, y Mimi
                creció trabajando el cacao con sus manos.
              </p>
              <p>
                Hoy en San Juan solo quedan tres hermanos que ofrecen esta
                medicina. Mimi recibió su vara sagrada como Ajqij y comparte las
                dos medicinas: el cacao y el fuego sagrado.
              </p>
              <div className={s.logoNote}>
                <img
                  src={`${ASSETS}/emblem.webp`}
                  alt=""
                  width={500}
                  height={390}
                  loading="lazy"
                />
                <p>
                  <strong>Ki&apos;Kotemaal</strong> es la felicidad, la alegría
                  y la esencia del amor. El búho es K&apos;eme, los ancestros
                  que la acompañan.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What guests say, from Google and Tripadvisor */}
        <section
          className={`${s.reviews} ${s.sand}`}
          aria-labelledby="opiniones"
        >
          <div className={`${s.wrap} ${s.section}`}>
            <div className={s.head} data-reveal>
              <p className={s.eyebrow}>Opiniones</p>
              <h2 id="opiniones">Lo que dicen quienes ya vinieron</h2>
            </div>
            <Reviews />
          </div>
        </section>

        {/* Moments */}
        <section className={s.gallery} aria-label="Momentos">
          {GALLERY.map((row) => (
            <div key={row.join()} className={s.galleryRow}>
              {row.map((g) => {
                const ratio = DIMS[g][0] / DIMS[g][1];
                return (
                  <Img
                    key={g}
                    name={g}
                    alt=""
                    sizes="(max-width: 640px) 100vw, 40vw"
                    style={{ flex: `${ratio} 1 ${Math.round(ratio * 230)}px` }}
                  />
                );
              })}
            </div>
          ))}
        </section>

        {/* Cacao to take home */}
        <section
          className={`${s.section} ${s.shop}`}
          aria-labelledby="shop-title"
        >
          <div className={`${s.wrap} ${s.split}`}>
            <div data-reveal>
              <p className={s.eyebrow}>Cacao para tu casa</p>
              <h2 id="shop-title">100% cacao ceremonial, hecho a mano</h2>
              <p>
                El mismo cacao de las ceremonias, en su estado natural, para tu
                práctica en casa.
              </p>
              <a
                className={s.ctaDark}
                href={wa(
                  "Hola Nana Mimi, quiero comprar cacao ceremonial. ¿Qué tamaños tienes?",
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Pedir cacao por WhatsApp
              </a>
            </div>
            <div className={s.labels} data-reveal>
              <img
                src={`${ASSETS}/label-200.webp`}
                alt="Etiqueta de Ki'Kotemaal Kakaw, 200 gramos"
                width={700}
                height={1069}
                loading="lazy"
              />
              <img
                src={`${ASSETS}/label-1000.webp`}
                alt="Etiqueta de Ki'Kotemaal Kakaw, 1000 gramos"
                width={700}
                height={1070}
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* Invitation */}
        <section className={s.invite} aria-labelledby="invite-title">
          <Img name="group-fire" alt="" sizes="100vw" className={s.inviteImg} />
          <div className={`${s.wrap} ${s.inviteBody}`} data-reveal>
            <h2 id="invite-title">Ven tal como eres.</h2>
            <p>
              No necesitas experiencia, solo un corazón abierto. Nana Mimi te
              recibe en español o en inglés.
            </p>
            <div className={s.heroActions}>
              <button
                type="button"
                className={s.cta}
                onClick={() => book("conexion")}
              >
                Reservar mi ceremonia
              </button>
              <a
                className={s.ghost}
                href={wa(
                  "Hola Nana Mimi, tengo una pregunta sobre la ceremonia de cacao.",
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Preguntar por WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Questions */}
        <section className={s.section} aria-labelledby="faq-title">
          <div className={`${s.wrap} ${s.faq}`}>
            <div>
              <p className={s.eyebrow}>Antes de venir</p>
              <h2 id="faq-title">Preguntas</h2>
            </div>
            <div>
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Booking */}
        <section
          id="reservar"
          className={`${s.section} ${s.booking}`}
          aria-labelledby="book-title"
        >
          <div className={`${s.wrap} ${s.bookGrid}`}>
            <div>
              <p className={s.eyebrow}>Reservar</p>
              <h2 id="book-title">Tu lugar en el círculo</h2>
              <p>
                Elige la experiencia, y el mensaje llega listo al WhatsApp de
                Nana Mimi. Ella te contesta con los días libres y el precio.
              </p>
              <ol className={s.howto}>
                <li>Elige experiencia y fecha</li>
                <li>Envía el mensaje por WhatsApp</li>
                <li>Nana Mimi te confirma</li>
              </ol>
            </div>
            <form
              className={s.form}
              onSubmit={(e) => {
                e.preventDefault();
                window.open(wa(message), "_blank", "noopener,noreferrer");
              }}
            >
              <label className={s.field}>
                <span>Experiencia</span>
                <select value={pick} onChange={(e) => setPick(e.target.value)}>
                  <optgroup label="Ceremonias y sesiones">
                    {SESSIONS.map((x) => (
                      <option key={x.id} value={x.id}>
                        {x.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Programas y retiros">
                    {PROGRAMS.map((x) => (
                      <option key={x.id} value={x.id}>
                        {x.name}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </label>
              <div className={s.row}>
                <label className={s.field}>
                  <span>Fecha (opcional)</span>
                  <input
                    type="date"
                    value={date}
                    min={today?.iso}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </label>
                <label className={s.field}>
                  <span>Personas</span>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={people}
                    onChange={(e) =>
                      setPeople(Math.max(1, Number(e.target.value) || 1))
                    }
                  />
                </label>
              </div>
              <fieldset className={s.langs}>
                <legend>Idioma</legend>
                {["español", "inglés"].map((l) => (
                  <label key={l}>
                    <input
                      type="radio"
                      name="lang"
                      checked={lang === l}
                      onChange={() => setLang(l)}
                    />
                    {l}
                  </label>
                ))}
              </fieldset>
              <label className={s.field}>
                <span>Tu nombre (opcional)</span>
                <input
                  type="text"
                  value={name}
                  autoComplete="given-name"
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <div className={s.preview}>
                <span>Tu mensaje</span>
                <p>{message}</p>
              </div>
              <button type="submit" className={s.cta}>
                Enviar por WhatsApp
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer id="pie" className={s.footer}>
        <div className={`${s.wrap} ${s.footGrid}`}>
          <div>
            <img
              src={`${ASSETS}/logo.svg`}
              alt="Ki'Kotemaal Kakaw"
              width={96}
              height={117}
              loading="lazy"
              className={s.footLogo}
            />
            <p>
              La medicina ancestral del cacao y del fuego sagrado, con la
              sabiduría del linaje de Nana Mimi.
            </p>
          </div>
          <div>
            <p className={s.footHead}>Visítanos</p>
            <p>7a calle, San Juan La Laguna</p>
            <p>Lago Atitlán, Guatemala</p>
          </div>
          <div>
            <p className={s.footHead}>Escríbenos</p>
            <p>
              <a
                href={wa("Hola Nana Mimi")}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp +502 5576 7184
              </a>
            </p>
          </div>
          <div>
            <p className={s.footHead}>Explorar</p>
            <p>
              <a href="#ceremonia">La ceremonia</a>
            </p>
            <p>
              <a href="#programas">Programas y retiros</a>
            </p>
            <p>
              <a href="#nahuales">Nahuales</a>
            </p>
          </div>
        </div>
        <p className={s.nahualNote}>
          Los significados de los nahuales en esta página son un borrador para
          revisar con Nana Mimi.
        </p>
      </footer>

      <button
        type="button"
        className={`${s.mobileBar} ${barHidden ? s.barHidden : ""}`}
        aria-hidden={barHidden}
        tabIndex={barHidden ? -1 : undefined}
        onClick={() => book("conexion")}
      >
        Reservar ceremonia de cacao
      </button>
    </div>
  );
}

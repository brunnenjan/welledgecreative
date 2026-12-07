/* eslint-disable @next/next/no-img-element */
import { ASSETS, href, photo, pick, type Lang } from "../i18n";
import s from "./identity.module.css";

const COLORS: [string, string, boolean][] = [
  ["Deep Ocean", "#073F43", true],
  ["Caribbean Turquoise", "#009D9A", false],
  ["Sunset Orange", "#FF7820", false],
  ["Tropical Coral", "#EF3158", false],
  ["Warm Sand", "#F6F2E9", false],
  ["Off White", "#FCFAF6", false],
];

export default function Identity({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const logo = <img className={s.mark} src={`${ASSETS}/logo.webp`} alt="" />;
  const when = t("21–25 enero 2027", "January 21–25, 2027");

  // Tuples, not a list of elements: the key sits on the figure that renders each one.
  /* eslint-disable react/jsx-key */
  const assets: [string, string, React.ReactNode][] = [
    [t("Publicación en redes", "Social post"), s.square, (<><img src={photo("beach-bay-s")} alt="" /><div className={s.card}>{logo}<b>{when}</b></div></>)],
    [t("Historia", "Story"), s.story, (<><img src={photo("beach-sail-s")} alt="" /><div className={s.card}><b>{t("Entrada gratis", "Free entry")}</b><span>{when}</span>{logo}</div></>)],
    [t("Anuncio de patrocinador", "Sponsor announcement"), s.square, (<div className={s.ocean}><span>{t("Nuevo aliado", "New partner")}</span><b>{t("TU MARCA", "YOUR BRAND")}</b><span>{when}</span></div>)],
    [t("Anuncio de expositor", "Exhibitor announcement"), s.square, (<div className={s.orange}><span>{t("Nos vemos en el stand", "Meet us at stand")}</span><b>{t("TU EMPRESA", "YOUR COMPANY")}</b><span>Playa Punta Popy</span></div>)],
    [t("Cabecera de correo", "Email header"), s.wide, (<div className={s.mail}>{logo}<b>{t("Donde la inversión se encuentra con el paraíso.", "Where real estate meets paradise.")}</b></div>)],
    [t("Banner digital", "Digital ad"), s.wide, (<><img src={photo("beach-sail-s")} alt="" /><div className={s.ribbon}><b>{t("Invierte frente al mar", "Invest by the sea")}</b><span>{t("Regístrate gratis →", "Register free →")}</span></div></>)],
    [t("Señalética del evento", "On-site signage"), s.wide, (<div className={s.sign}><b>← {t("Conferencias", "Talks")}</b><b>{t("Stands inmobiliarios", "Property stands")} →</b><b>↑ VIP Lounge</b></div>)],
    [t("Portada del programa", "Programme cover"), s.story, (<div className={s.cover}>{logo}<img src={photo("beach-bay-s")} alt="" /><b>{t("Programa oficial", "Official programme")}</b></div>)],
  ];
  /* eslint-enable react/jsx-key */

  return (
    <main className={s.page}>
      <header className={s.top}>
        <a href={href(lang)}>← {t("Volver a la propuesta", "Back to the proposal")}</a>
        <a href={href(lang === "es" ? "en" : "es", "identity")}>{lang === "es" ? "English" : "Español"}</a>
      </header>
      <h1>{t("Sistema de marca", "Brand system")}</h1>

      <h2>Logo</h2>
      <div className={s.logos}>
        <div><img src={`${ASSETS}/logo.webp`} alt={t("Logo sobre blanco", "Logo on white")} /></div>
        <div className={s.sand}><img src={`${ASSETS}/logo.webp`} alt={t("Logo sobre arena", "Logo on sand")} /></div>
      </div>
      <p>{t("Siempre sobre fondos claros: sobre oscuro se pierde “Samaná”. Sobre fotos, en una caja clara. Espacio libre alrededor: la altura de la palabra “Samaná”. El archivo es de imagen; para impresión grande hace falta redibujarlo en vector.", "Always on light backgrounds: “Samaná” disappears on dark. On photos, inside a light box. Clear space: the height of the word “Samaná”. The file is a raster image; large print needs a vector redraw.")}</p>

      <h2>{t("Color", "Colour")}</h2>
      <ul className={s.colors}>
        {COLORS.map(([name, hex, dark]) => (
          <li key={hex} style={{ background: hex, color: dark ? "#fff" : "#052d30" }}>
            <b>{name}</b>
            <span>{hex}</span>
          </li>
        ))}
      </ul>
      <p>{t("Océano y arena son la base. Naranja solo para la acción principal, coral y turquesa como acentos.", "Ocean and sand are the base. Orange only for the main action, coral and turquoise as accents.")}</p>

      <h2>{t("Tipografía y componentes", "Type and components")}</h2>
      <p className={s.display}>Plus Jakarta Sans</p>
      <p>{t("Titulares en 800, texto en 400 y 600. Botones rectos, líneas finas, mucho aire, pocas tarjetas.", "Headlines in 800, text in 400 and 600. Straight buttons, thin rules, plenty of air, few cards.")}</p>
      <div className={s.buttons}>
        <span className={s.primary}>{t("Acción principal", "Main action")}</span>
        <span className={s.secondary}>{t("Secundaria", "Secondary")}</span>
        <span className={s.noteChip}>{t("Nota del borrador", "Draft note")}</span>
      </div>

      <h2>{t("Piezas de marketing", "Marketing assets")}</h2>
      <p>{t("Plantillas de concepto con la misma identidad.", "Concept templates sharing one identity.")}</p>
      <div className={s.assets}>
        {assets.map(([name, shape, art]) => (
          <figure key={name} className={shape === s.wide ? s.span : undefined}>
            <div className={`${s.frame} ${shape}`}>{art}</div>
            <figcaption>{name}</figcaption>
          </figure>
        ))}
      </div>
    </main>
  );
}

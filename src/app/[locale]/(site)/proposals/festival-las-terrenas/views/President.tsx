/* eslint-disable @next/next/no-img-element */
import { CONTACT, wa } from "../data";
import { ASSETS, pick, type Lang } from "../i18n";
import s from "./site.module.css";

/** Fede Busquets with the quote and facts published on the festival's website. */
export default function President({ lang, main }: { lang: Lang; main?: boolean }) {
  const t = pick(lang);
  const Title = main ? "h1" : "h2";
  return (
    <section className={s.president}>
      <div className={s.portrait}>
        <img src={`${ASSETS}/fede.webp`} alt="Fede Busquets" width={900} height={988} loading={main ? "eager" : "lazy"} />
      </div>
      <div className={s.presidentText}>
        <p className={s.kicker}>{t("Presidente del festival", "Festival president")}</p>
        <Title>Fede Busquets</Title>
        <blockquote>
          {t("“Las grandes oportunidades nacen cuando conectamos personas, ideas y lugares con potencial. Y Las Terrenas es uno de esos lugares.”", "“Great opportunities are born when we connect people, ideas and places with potential. And Las Terrenas is one of those places.”")}
        </blockquote>
        <ul>
          <li>{t("Más de 48 años de mercado entre Europa y República Dominicana", "More than 48 years in the market between Europe and the Dominican Republic")}</li>
          <li>{t("Festival presentado junto al alcalde de Las Terrenas", "Festival presented alongside the mayor of Las Terrenas")}</li>
        </ul>
        <a className={`${s.btn} ${s.primary}`} href={wa(t("Hola Fede, quiero hablar sobre el 2.º Festival.", "Hello Fede, I would like to talk about the 2nd Festival."))} data-event="whatsapp_click">
          {t("Hablar con Fede por WhatsApp", "Talk to Fede on WhatsApp")}
        </a>
        <p className={s.small}>{CONTACT.phone}</p>
      </div>
    </section>
  );
}

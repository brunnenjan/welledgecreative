/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import { CONTACT, wa } from "../data";
import { ASSETS, LANGS, LANG_NAMES, pick, site, type Lang } from "../i18n";
import Lightbox from "./Lightbox";
import s from "./site.module.css";

export default function SiteShell({ lang, page, children }: { lang: Lang; page: string; children: ReactNode }) {
  const t = pick(lang);
  const nav: [string, string][] = [
    ["programme", t("Programa", "Programme")],
    ["sponsor", t("Patrocina", "Sponsor")],
    ["exhibit", t("Expón", "Exhibit")],
    ["visit", t("Visítanos", "Visit")],
    ["about", t("Prensa", "Press")],
  ];
  // The two campaign priorities. Swap them here as the event gets closer.
  const primary = { to: site(lang, "sponsor", "enquiry"), label: t("Quiero patrocinar", "Become a Sponsor"), short: t("Patrocinar", "Sponsor"), event: "sponsor_cta" };
  const secondary = { to: CONTACT.eventbrite, label: t("Registro gratis", "Register for Free"), short: t("Registro gratis", "Register free"), event: "register_cta" };

  const links = nav.map(([slug, label]) => (
    <a key={slug} href={site(lang, slug)} aria-current={page === slug ? "page" : undefined}>
      {label}
    </a>
  ));
  const languages = LANGS.map((l) => (
    <a key={l} href={site(l, page)} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined}>
      {LANG_NAMES[l]}
    </a>
  ));

  return (
    <div className={s.site}>
      <div className={s.draftBar}>
        <span>{t("Borrador de Well Edge Creative. No es la web oficial.", "Draft by Well Edge Creative. Not the official website.")}</span>
        {lang !== "en" && lang !== "es" && <span>{t("Traducción pendiente de revisión.", "Translation awaiting proofreading.")}</span>}
      </div>
      <header className={s.header}>
        <a href={site(lang)} className={page ? s.logo : s.wordmark}>
          {page ? <img src={`${ASSETS}/logo.webp`} alt={t("2.º Festival Internacional Inmobiliario de Las Terrenas, inicio", "2nd Las Terrenas International Real Estate Festival, home")} width={1321} height={917} /> : <span>Las Terrenas <em>2027</em></span>}
        </a>
        <nav className={s.nav} aria-label={t("Principal", "Main")}>{links}</nav>
        <div className={s.headerActions}>
          <a className={`${s.btn} ${s.ghost}`} href={secondary.to} data-event={secondary.event}>{secondary.label}</a>
          <a className={`${s.btn} ${s.primary}`} href={primary.to} data-event={primary.event}>{primary.label}</a>
        </div>
        <details className={s.langs}>
          <summary aria-label={t("Idioma", "Language")}>{lang.toUpperCase()}</summary>
          <div>{languages}</div>
        </details>
        <details className={s.menu}>
          <summary>{t("Menú", "Menu")}</summary>
          <nav aria-label={t("Principal", "Main")}>
            {links}
          </nav>
        </details>
      </header>

      <main>{children}</main>
      <Lightbox lang={lang} />

      <footer className={s.footer}>
        <div className={s.footerLogo}>
          <img src={`${ASSETS}/logo.webp`} alt="" width={1321} height={917} loading="lazy" />
        </div>
        <div className={s.footerGrid}>
          <div>
            <h3>{t("El festival", "The festival")}</h3>
            {links}
          </div>
          <div>
            <h3>{t("Contacto", "Contact")}</h3>
            <a href={wa(t("Hola, tengo una pregunta sobre el 2.º Festival de Las Terrenas.", "Hello, I have a question about the 2nd Las Terrenas Festival."))} data-event="whatsapp_click">WhatsApp {CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`} data-event="email_click">{CONTACT.email}</a>
            <a href={CONTACT.instagram}>Instagram</a>
            <a href={CONTACT.facebook}>Facebook</a>
          </div>
          <div>
            <h3>{t("Más", "More")}</h3>
            <a href={site(lang, "about", "press")}>{t("Recursos de prensa", "Press resources")}</a>
            <a href={CONTACT.privacy}>{t("Política de privacidad", "Privacy policy (Spanish)")}</a>
            <div className={s.footerLangs}>{languages}</div>
          </div>
        </div>
        <a className={s.credit} href="https://www.welledgecreative.com" target="_blank" rel="noopener">
          <span>{t("Concepto y diseño", "Concept and design")}</span>
          <img src="/proposals/festival-las-terrenas/welledge.webp" alt="Well Edge Creative" width={900} height={326} loading="lazy" />
        </a>
        <p className={s.footerNote}>{t("Organiza FEDE Real Estate · Borrador de diseño de Well Edge Creative", "Organised by FEDE Real Estate · Design draft by Well Edge Creative")} · {t("Fotos de playa", "Beach photos")}: Victor Rosario, Ruddy Corporan (Unsplash)</p>
      </footer>

      <div className={s.dock}>
        <a className={`${s.btn} ${s.ghost}`} href={secondary.to} data-event={secondary.event}>{secondary.short}</a>
        <a className={`${s.btn} ${s.primary}`} href={primary.to} data-event={primary.event}>{primary.short}</a>
      </div>
    </div>
  );
}

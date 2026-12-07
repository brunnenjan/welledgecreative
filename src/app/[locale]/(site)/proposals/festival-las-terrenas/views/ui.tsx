/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import { PARTNERS, TERMS } from "../data";
import { from, pick, site, type Lang } from "../i18n";
import s from "./site.module.css";

export function Hero({ eyebrow, title, text, img, alt, children }: { eyebrow: string; title: ReactNode; text: string; img: string; alt: string; children?: ReactNode }) {
  return (
    <section className={s.hero}>
      <div className={s.heroText}>
        <p className={s.kicker}>{eyebrow}</p>
        <h1>{title}</h1>
        <p className={s.heroLead}>{text}</p>
        {children}
      </div>
      <div className={s.heroPhoto}>
        <img src={img} alt={alt} />
      </div>
    </section>
  );
}

export function Head({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return (
    <header className={s.head}>
      <p className={s.kicker}>{kicker}</p>
      <h2>{title}</h2>
      {text && <p className={s.headText}>{text}</p>}
    </header>
  );
}

/** A mark for the organisers: what still needs their data or approval before launch. */
export function Note({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <aside className={s.draftNote}>
      <strong>{pick(lang)("Nota del borrador", "Draft note")}</strong>
      <span>{children}</span>
    </aside>
  );
}

export function Partners({ lang }: { lang: Lang }) {
  const t = pick(lang);
  return (
    <section className={s.section}>
      <Head kicker={t("Ya confirmados", "Already confirmed")} title={t("Quienes nos acompañan", "Who is on board")} />
      <ul className={s.partners}>
        {PARTNERS.map((p) => (
          <li key={p.name}>
            <img src={p.src} alt={p.name} loading="lazy" />
          </li>
        ))}
      </ul>
      <div className={s.openSlot}>
        <p>{t("El siguiente logo puede ser el de tu marca.", "The next logo can be your brand’s.")}</p>
        <a className={`${s.btn} ${s.primary}`} href={site(lang, "sponsor", "enquiry")} data-event="sponsor_cta">
          {t("Quiero patrocinar", "Become a Sponsor")}
        </a>
      </div>
    </section>
  );
}

export function Terms({ lang }: { lang: Lang }) {
  const l = from(lang);
  return (
    <ul className={s.terms}>
      {TERMS.map((term) => (
        <li key={term[1]}>{l(term)}</li>
      ))}
    </ul>
  );
}

export function Faq({ items }: { items: [string, string][] }) {
  return (
    <div className={s.faq}>
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}

/** The wave from the logo, as the edge between sea and sand. */
export function Wave({ top }: { top?: boolean }) {
  return (
    <svg className={top ? s.waveTop : s.wave} viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 32C180 4 360 4 540 28s360 34 540 12 270-32 360-16v36H0Z" />
    </svg>
  );
}

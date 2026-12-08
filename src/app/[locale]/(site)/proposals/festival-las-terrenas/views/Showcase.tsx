"use client";

import { useState } from "react";
import DesktopFrame from "../../blue-osa/phase-1/DesktopFrame";
import { pick, site, type Lang } from "../i18n";
import s from "./proposal.module.css";

/** The new website, live: one set of tabs drives the desktop and the phone preview. */
export default function Showcase({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const [page, setPage] = useState("");
  const pages: [string, string, string][] = [
    ["", t("Inicio", "Homepage"), t("El festival completo y sus tres entradas.", "The whole festival and its three ways in.")],
    ["visit", t("Visita", "Visit"), t("El visitante descubre el programa y se registra.", "Visitors discover the programme and register.")],
    ["exhibit", t("Expón", "Exhibit"), t("El expositor ve tamaños y precios y pide su stand.", "Exhibitors see sizes and prices and request a stand.")],
    ["sponsor", t("Patrocina", "Sponsor"), t("El patrocinador compara paquetes y pide una propuesta.", "Sponsors compare packages and request a proposal.")],
  ];
  const src = site(lang, page);
  const [, name, note] = pages.find(([id]) => id === page)!;

  return (
    <>
      <div className={s.tabs} role="group" aria-label={t("Elegir página", "Choose a page")}>
        {pages.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={page === id} onClick={() => setPage(id)}>{label}</button>
        ))}
        <a href={src} target="_blank" rel="noopener">{t("Pantalla completa ↗", "Full screen ↗")}</a>
      </div>
      <p className={s.tabNote} aria-live="polite">{note}</p>
      <div className={s.devices}>
        <div className={s.window}>
          <div className={s.windowBar}><i /><i /><i /></div>
          <DesktopFrame key={src} src={src} title={`${name}: ${t("en computadora", "on desktop")}`} className={s.screen} />
        </div>
        <div className={s.phone}>
          <iframe key={src} src={src} title={`${name}: ${t("en el celular", "on a phone")}`} loading="lazy" />
        </div>
      </div>
    </>
  );
}

/** A link into the appendix that also unfolds the chapter it points to. */
export function Unfold({ to, children, className }: { to: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={`#${to}`}
      className={className}
      onClick={() => {
        const target = document.getElementById(to);
        if (target instanceof HTMLDetailsElement) target.open = true;
      }}
    >
      {children}
    </a>
  );
}

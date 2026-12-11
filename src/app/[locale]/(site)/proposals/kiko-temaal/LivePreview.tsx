"use client";

import { useState } from "react";
import styles from "./kiko.module.css";

const URL = "/en/proposals/kiko-temaal/web";

const TEXT = {
  es: {
    group: "Ver la web en",
    desk: "Computadora",
    phone: "Celular",
    open: "Abrir en pantalla completa ↗",
    bar: "Tu nueva web · borrador",
    title: "Tu nueva web, en vivo",
    hint: "Es la web de verdad: puedes bajar, tocar las piedras y probar el formulario de reserva.",
  },
  en: {
    group: "View the website on",
    desk: "Computer",
    phone: "Phone",
    open: "Open full screen ↗",
    bar: "Your new website · draft",
    title: "Your new website, live",
    hint: "This is the real website: scroll down, tap the stones and try the booking form.",
  },
};

// The live draft of the new website, inside the proposal, so Mimi can scroll and tap it here.
export default function LivePreview({ lang = "es" }: { lang?: "es" | "en" }) {
  const t = TEXT[lang];
  const [view, setView] = useState<"desk" | "phone">("desk");

  return (
    <div className={styles.live}>
      <div className={styles.liveBar}>
        <div className={styles.liveToggle} role="group" aria-label={t.group}>
          <button
            type="button"
            aria-pressed={view === "desk"}
            onClick={() => setView("desk")}
          >
            {t.desk}
          </button>
          <button
            type="button"
            aria-pressed={view === "phone"}
            onClick={() => setView("phone")}
          >
            {t.phone}
          </button>
        </div>
        <a
          href={URL}
          target="_blank"
          rel="noopener"
          className={styles.liveOpen}
        >
          {t.open}
        </a>
      </div>
      <div className={view === "phone" ? styles.livePhone : styles.liveDesk}>
        <div className={styles.liveChrome} aria-hidden="true">
          <span />
          <span />
          <span />
          <em>{t.bar}</em>
        </div>
        <iframe
          src={URL}
          title={t.title}
          loading="lazy"
          className={styles.liveFrame}
        />
      </div>
      <p className={styles.liveHint}>{t.hint}</p>
    </div>
  );
}

"use client";

import { useState } from "react";
import styles from "./kiko.module.css";

const URL = "/en/proposals/kiko-temaal/web";

// The live draft of the new website, inside the proposal, so Mimi can scroll and tap it here.
export default function LivePreview() {
  const [view, setView] = useState<"desk" | "phone">("desk");

  return (
    <div className={styles.live}>
      <div className={styles.liveBar}>
        <div
          className={styles.liveToggle}
          role="group"
          aria-label="Ver la web en"
        >
          <button
            type="button"
            aria-pressed={view === "desk"}
            onClick={() => setView("desk")}
          >
            Computadora
          </button>
          <button
            type="button"
            aria-pressed={view === "phone"}
            onClick={() => setView("phone")}
          >
            Celular
          </button>
        </div>
        <a
          href={URL}
          target="_blank"
          rel="noopener"
          className={styles.liveOpen}
        >
          Abrir en pantalla completa ↗
        </a>
      </div>
      <div className={view === "phone" ? styles.livePhone : styles.liveDesk}>
        <div className={styles.liveChrome} aria-hidden="true">
          <span />
          <span />
          <span />
          <em>Tu nueva web · borrador</em>
        </div>
        <iframe
          src={URL}
          title="Tu nueva web, en vivo"
          loading="lazy"
          className={styles.liveFrame}
        />
      </div>
      <p className={styles.liveHint}>
        Es la web de verdad: puedes bajar, tocar las piedras y probar el
        formulario de reserva.
      </p>
    </div>
  );
}

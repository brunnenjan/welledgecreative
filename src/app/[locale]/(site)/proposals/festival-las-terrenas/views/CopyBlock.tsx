"use client";

import { useState } from "react";
import { pick, type Lang } from "../i18n";
import s from "./kit.module.css";

/** A ready message: read it, copy it, send it from your own phone or mailbox. Nothing is sent from here. */
export default function CopyBlock({ lang, title, hint, text }: { lang: Lang; title: string; hint: string; text: string }) {
  const t = pick(lang);
  const [copied, setCopied] = useState(false);
  return (
    <article className={s.message}>
      <header>
        <h3>{title}</h3>
        <p>{hint}</p>
        <button type="button" onClick={() => navigator.clipboard?.writeText(text).then(() => setCopied(true))}>{copied ? t("Copiado", "Copied") : t("Copiar texto", "Copy text")}</button>
      </header>
      <pre>{text}</pre>
    </article>
  );
}

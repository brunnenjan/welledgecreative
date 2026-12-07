"use client";

import { useState } from "react";
import { pick, type Lang } from "../i18n";
import s from "./site.module.css";

/** Lets a prospect forward this page inside their own company. */
export default function Share({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const [copied, setCopied] = useState(false);
  const subject = t("Patrocinio: Festival Inmobiliario de Las Terrenas, 21–25 enero 2027", "Sponsorship: Las Terrenas Real Estate Festival, January 21–25, 2027");
  const text = t("Te comparto la oportunidad de patrocinio del festival en Las Terrenas:", "Sharing the sponsorship opportunity for the festival in Las Terrenas:");
  const link = () => window.location.href.split("#")[0];
  const open = (url: string) => window.open(url, "_blank", "noopener");

  return (
    <div className={s.share}>
      <button type="button" onClick={() => open(`https://wa.me/?text=${encodeURIComponent(`${text} ${link()}`)}`)}>WhatsApp</button>
      <button type="button" onClick={() => { window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${text}\n${link()}`)}`; }}>{t("Correo", "Email")}</button>
      <button type="button" onClick={() => open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(link())}`)}>LinkedIn</button>
      <button type="button" onClick={() => navigator.clipboard?.writeText(link()).then(() => setCopied(true))}>{copied ? t("Enlace copiado", "Link copied") : t("Copiar enlace", "Copy link")}</button>
    </div>
  );
}

"use client";

import { useState } from "react";
import { ACTIVITIES } from "../data";
import { from, pick, type Lang } from "../i18n";
import s from "./site.module.css";

export default function Activities({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const l = from(lang);
  const [cat, setCat] = useState<number | null>(null);
  const list = ACTIVITIES.filter((_, i) => cat === null || i === cat);

  return (
    <>
      <div className={s.chips} role="group" aria-label={t("Categorías", "Categories")}>
        <button type="button" aria-pressed={cat === null} onClick={() => setCat(null)}>{t("Todo", "Everything")}</button>
        {ACTIVITIES.map((a, i) => (
          <button key={a.cat[1]} type="button" aria-pressed={cat === i} onClick={() => setCat(i)}>{l(a.cat)}</button>
        ))}
      </div>
      <div className={s.activityList}>
        {list.map((a) => (
          <div key={a.cat[1]}>
            <h3>{l(a.cat)}</h3>
            <ul>
              {a.items.map((item) => (
                <li key={item[1]}>
                  <span>{l(item)}</span>
                  <em>{t("Horario por anunciar", "Time to be announced")}</em>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

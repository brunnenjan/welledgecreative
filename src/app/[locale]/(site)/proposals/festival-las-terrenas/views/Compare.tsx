"use client";

import { useState } from "react";
import { BASE_BENEFITS, MATRIX, PACKAGES } from "../data";
import { from, pick, type Lang } from "../i18n";
import { Choose } from "./Lead";
import s from "./site.module.css";

/** Seven packages side by side. Turn columns off to compare only the ones you are weighing up. */
export default function Compare({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const l = from(lang);
  const [shown, setShown] = useState<number[]>(PACKAGES.map((p) => p.n));
  const toggle = (n: number) =>
    setShown((now) => (now.includes(n) ? (now.length > 1 ? now.filter((x) => x !== n) : now) : [...now, n].sort()));
  const visible = PACKAGES.filter((p) => shown.includes(p.n));
  const word = t("Paquete", "Package");

  return (
    <>
      <div className={s.chips} role="group" aria-label={t("Paquetes a comparar", "Packages to compare")}>
        {PACKAGES.map((p) => (
          <button key={p.n} type="button" aria-pressed={shown.includes(p.n)} onClick={() => toggle(p.n)}>
            {l(p.name)} · {p.price}
          </button>
        ))}
      </div>

      <div className={s.tableWrap} tabIndex={0} role="region" aria-label={t("Comparación de paquetes", "Package comparison")}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">{t("Beneficio", "Benefit")}</th>
              {visible.map((p) => (
                <th key={p.n} scope="col">
                  <span>{`${word} ${p.n}`}</span>
                  <b>{l(p.name)}</b>
                  <strong>{p.price}</strong>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MATRIX.map((row) => (
              <tr key={row.label[1]}>
                <th scope="row">{l(row.label)}</th>
                {visible.map((p) => {
                  const cell = row.cells[p.n - 1];
                  const text = typeof cell === "string" ? cell : l(cell);
                  return (
                    <td key={p.n} data-empty={text === "–" || undefined}>
                      {text}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td />
              {visible.map((p) => (
                <td key={p.n}>
                  <Choose className={s.textLink} value={`${word} ${p.n} (${p.price})`} label={t("Me interesa →", "I’m interested →")} />
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
      <p className={s.small}>
        {t("– = no figura en ese paquete. Exclusividad por categoría: por orden de confirmación. Ningún paquete incluye stand.", "– = not listed for that package. Category exclusivity: in order of confirmation. No package includes a stand.")}
      </p>

      <div className={s.packList}>
        <p className={s.packBase}>
          <strong>{t("Todos los paquetes incluyen: ", "Every package includes: ")}</strong>
          {BASE_BENEFITS.map(l).join(" · ")}
        </p>
        {PACKAGES.map((p) => (
          <details key={p.n}>
            <summary>
              <span>{`${word} ${p.n}`}</span>
              <b>{l(p.name)}</b>
              <strong>{p.price}</strong>
            </summary>
            <div>
              <p>{l(p.line)}</p>
              <ul>
                {p.items.map((item) => (
                  <li key={item[1]}>{l(item)}</li>
                ))}
              </ul>
              <Choose className={`${s.btn} ${s.primary}`} value={`${word} ${p.n} (${p.price})`} label={t("Pedir este paquete", "Request this package")} />
            </div>
          </details>
        ))}
      </div>
    </>
  );
}

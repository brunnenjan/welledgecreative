/* eslint-disable @next/next/no-img-element */
import { EDITION, shot } from "../data";
import { from, photo, type Lang } from "../i18n";
import s from "./site.module.css";

/** Real photographs of the 1st edition. `pick` shows a chosen few, in that order; without it, all of them. */
export default function Gallery({ lang, pick, className }: { lang: Lang; pick?: string[]; className?: string }) {
  const l = from(lang);
  const shown = pick ? pick.map((id) => EDITION.find((p) => p.id === id)!) : EDITION;
  return (
    <div className={className ?? s.contact_sheet}>
      {shown.map((p) => (
        <figure key={p.id}>
          <img src={p.id.startsWith("ev-") ? photo(p.id) : shot(p.id)} alt={l(p.caption)} loading="lazy" />
          <figcaption>{l(p.caption)}</figcaption>
        </figure>
      ))}
    </div>
  );
}

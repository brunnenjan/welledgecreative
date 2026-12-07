import { LEVELS } from "../data";
import { from, pick, site, type Lang } from "../i18n";
import { Choose } from "./Lead";
import s from "./site.module.css";

export const levelOption = (lang: Lang, i: number) => `${from(lang)(LEVELS[i].name)} (${LEVELS[i].range})`;

/** The whole sponsorship offer at a glance. On the sponsor page the button preselects the form. */
export default function Levels({ lang, onPage }: { lang: Lang; onPage?: boolean }) {
  const t = pick(lang);
  const l = from(lang);
  return (
    <ul className={s.levels}>
      {LEVELS.map((level, i) => {
        const label = i === 2 ? t("Conversemos en persona", "Talk to us in person") : t("Me interesa", "I’m interested");
        return (
          <li key={level.id} data-level={i}>
            <p className={s.levelName}>{l(level.name)}</p>
            <p className={s.levelPrice}>
              <span>{t("desde", "from")}</span> {level.from}
            </p>
            <p className={s.levelPromise}>{l(level.promise)}</p>
            <ul>
              {level.points.map((p) => (
                <li key={p[1]}>{l(p)}</li>
              ))}
            </ul>
            <p className={s.levelPacks}>
              {l(level.packages)} · {level.range}
            </p>
            {onPage ? (
              <Choose className={`${s.btn} ${s.dim}`} value={levelOption(lang, i)} label={label} />
            ) : (
              <a className={`${s.btn} ${s.dim}`} href={`${site(lang, "sponsor")}?interest=${encodeURIComponent(levelOption(lang, i))}#enquiry`} data-event="sponsor_cta">
                {label}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}

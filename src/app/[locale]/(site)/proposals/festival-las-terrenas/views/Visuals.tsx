/* eslint-disable @next/next/no-img-element */
import { ASSETS, pick, type Lang } from "../i18n";
import s from "./visuals.module.css";

/** Concept visuals for sponsors. Placeholders only: no real brand is shown and no price. */
export default function Visuals({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const alt = t("Visualizaciones conceptuales. Lo incluido depende del paquete.", "Concept visuals. What is included depends on the package.");
  return (
    <div className={s.visuals}>
      {["stage", "flags", "lounge", "entrance", "gate"].map((name) => (
        <img key={name} src={`${ASSETS}/mock-${name}.webp`} alt={alt} width={1672} height={941} loading="lazy" />
      ))}
    </div>
  );
}

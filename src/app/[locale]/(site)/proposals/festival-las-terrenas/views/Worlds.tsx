/* eslint-disable @next/next/no-img-element */
import { photo, pick, type Lang } from "../i18n";
import s from "./site.module.css";

/** What a visitor can experience: shown on the home page and on the visit page. */
export default function Worlds({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const list = (es: string, en: string) => t(es, en).split("|");
  const worlds = [
    { img: "dest-real-estate-aerial-s", tone: "ocean", name: t("Invertir y hacer negocios", "Invest and do business"), items: list("Proyectos y preventas|Open house privado|Conferencias y paneles|Encuentros con inversionistas", "Projects and pre-sales|Private open house|Talks and panels|Meetings with investors") },
    { img: "ev-img_3966", tone: "coral", name: t("Música y fiesta", "Music and nights"), items: list("Conciertos y música en vivo|DJ y bailes|Reina y Miss Festival|Escenario frente al mar", "Concerts and live music|DJs and dancing|Festival Queen and Miss Festival|Seafront stage") },
    { img: "dest-catamaran", tone: "turq", name: t("Playa y deporte", "Beach and sport"), items: list("Voleibol de playa|Carreras running y bici|Exhibición de kitesurf|Excursiones y catamarán", "Beach volleyball|Running and bike races|Kitesurf show|Excursions and catamaran") },
    { img: "dest-beach-palms-s", tone: "orange", name: t("Sabor y cultura", "Food and culture"), items: list("Food court|Mercadillo hippie|10 países invitados, 2 por día|Concentración de vehículos", "Food court|Hippie market|10 guest countries, 2 a day|Vehicle meet-up") },
  ];

  return (
    <div className={s.worlds}>
      {worlds.map((w) => (
        <article key={w.name} data-tone={w.tone}>
          <img src={photo(w.img)} alt="" loading="lazy" />
          <h3>{w.name}</h3>
          <ul>
            {w.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useI18n } from "@/components/providers/I18nProvider";
import { track } from "@/lib/track";
import s from "./PartnerFilm.module.css";

/** Cross link to the film partner, One Last Good Idea. Used on the pages where hotels and clubs look. */
const COPY = {
  en: {
    eyebrow: "Film partner",
    title: "A website shows your place. A film lets guests feel it.",
    text: "For boutique hotels, yacht clubs, villas and everyone who wants to be seen well: One Last Good Idea films your place, I build the website around it.",
    story: "How we work together",
    visit: "Watch their films",
    alt: "The One Last Good Idea homepage opening inside a villa",
  },
  de: {
    eyebrow: "Filmpartner",
    title: "Eine Website zeigt deinen Ort. Ein Film lässt Gäste ihn fühlen.",
    text: "Für Boutique Hotels, Yachtclubs, Villen und alle, die sich gut zeigen wollen: One Last Good Idea filmt deinen Ort, ich baue die Website darum.",
    story: "So arbeiten wir zusammen",
    visit: "Ihre Filme ansehen",
    alt: "Die Startseite von One Last Good Idea mit Blick in eine Villa",
  },
};

export default function PartnerFilm({ place }: { place: string }) {
  const { locale } = useI18n();
  const c = COPY[locale === "de" ? "de" : "en"];
  const href = `https://onelastgoodidea.com/?utm_source=welledgecreative&utm_medium=partner&utm_campaign=${place}`;

  return (
    <aside className={s.band} aria-label={c.eyebrow}>
      <div className={s.card}>
        <div className={s.text}>
          <p className={s.eyebrow}>{c.eyebrow} · One Last Good Idea</p>
          <h2>{c.title}</h2>
          <p>{c.text}</p>
          <div className={s.actions}>
            <Link href={`/${locale}/case-studies/one-last-good-idea`} className="btn btn-primary">
              {c.story}
            </Link>
            <a href={href} target="_blank" rel="noopener" className={s.link} onClick={() => track("partner_click", { partner: "onelastgoodidea", place })}>
              {c.visit}
            </a>
          </div>
        </div>
        <div className={s.media}>
          <Image src="/case-studies/one-last-good-idea/v2/home.webp" alt={c.alt} fill sizes="(max-width: 800px) 100vw, 520px" />
        </div>
      </div>
    </aside>
  );
}

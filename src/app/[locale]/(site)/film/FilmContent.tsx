"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useI18n } from "@/components/providers/I18nProvider";
import { track } from "@/lib/track";
import { COPY } from "./content";
import s from "./film.module.css";

const CALENDLY = "https://calendly.com/well-edge-creative/30min";
const PARTNER = "https://onelastgoodidea.com/?utm_source=welledgecreative&utm_medium=partner&utm_campaign=film_funnel";

/** The funnel for film plus website: boutique hotels, yachts and yacht clubs, and existing clients. */
export default function FilmContent() {
  const { locale } = useI18n();
  const c = COPY[locale === "de" ? "de" : "en"];
  const contact = `/${locale}/contact?topic=film`;
  const video = useRef<HTMLVideoElement>(null);

  // The loop starts only for visitors who have not asked for less motion. Phones get the upright cut.
  useEffect(() => {
    const el = video.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const name = window.matchMedia("(max-width: 700px)").matches ? "hero-mix-portrait" : "hero-mix";
    el.poster = `/film/${name}-poster.webp`;
    el.src = `/film/${name}.${el.canPlayType("video/webm") ? "webm" : "mp4"}`;
    el.play().catch(() => {});
  }, []);

  const actions = (
    <div className={s.actions}>
      <a href={CALENDLY} target="_blank" rel="noopener" className="btn btn-primary">
        {c.primary}
      </a>
      <Link href={contact} className={s.ghost}>
        {c.secondary}
      </Link>
    </div>
  );

  return (
    <>
      <Header className={s.header} />
      <main className={s.page}>
        <section className={s.hero}>
          <video ref={video} className={s.video} muted loop playsInline preload="none" poster="/film/hero-mix-poster.webp" aria-label={c.videoLabel} />
          <div className={s.shade} />
          <div className={`${s.wrap} ${s.heroText}`}>
            <p className={s.eyebrow}>{c.eyebrow}</p>
            <h1>{c.title}</h1>
            <p className={s.lead}>{c.lead}</p>
            {actions}
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}>
            <p className={s.eyebrow}>{c.forEyebrow}</p>
            <h2>{c.forTitle}</h2>
            <ul className={s.cards}>
              {c.audiences.map((a) => (
                <li key={a.name}>
                  <div className={s.shot}>
                    <Image src={`/film/${a.img}.webp`} alt={a.alt} fill sizes="(max-width: 800px) 100vw, 360px" />
                  </div>
                  <h3>{a.name}</h3>
                  <p>{a.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${s.section} ${s.sand}`}>
          <div className={s.wrap}>
            <p className={s.eyebrow}>{c.getEyebrow}</p>
            <h2>{c.getTitle}</h2>
            <ul className={s.cols}>
              {c.get.map((g) => (
                <li key={g.name}>
                  <h3>{g.name}</h3>
                  <p>{g.text}</p>
                </li>
              ))}
            </ul>
            <p className={s.more}>
              <a href={PARTNER} target="_blank" rel="noopener" onClick={() => track("partner_click", { partner: "onelastgoodidea", place: "film_funnel" })}>
                {c.work}
              </a>
              <Link href={`/${locale}/case-studies/one-last-good-idea`}>{c.story}</Link>
            </p>
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}>
            <p className={s.eyebrow}>{c.stepsEyebrow}</p>
            <h2>{c.stepsTitle}</h2>
            <ol className={s.cols}>
              {c.steps.map((st, i) => (
                <li key={st.name}>
                  <span className={s.num}>0{i + 1}</span>
                  <h3>{st.name}</h3>
                  <p>{st.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`${s.section} ${s.sand}`}>
          <div className={`${s.wrap} ${s.client}`}>
            <div>
              <p className={s.eyebrow}>{c.clientEyebrow}</p>
              <h2>{c.clientTitle}</h2>
              <p className={s.text}>{c.clientText}</p>
              <Link href={contact} className="btn btn-primary">
                {c.clientCta}
              </Link>
            </div>
            <div className={s.shot}>
              <Image src="/film/cat-topdown.webp" alt="" fill sizes="(max-width: 800px) 100vw, 540px" />
            </div>
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}>
            <p className={s.eyebrow}>{c.teamEyebrow}</p>
            <h2>{c.teamTitle}</h2>
            <ul className={s.team}>
              {c.team.map((p) => (
                <li key={p.name}>
                  <Image src={p.img} alt={p.name} width={96} height={96} />
                  <div>
                    <h3>{p.name}</h3>
                    <p>{p.role}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.close}>
          <div className={s.wrap}>
            <h2>{c.closeTitle}</h2>
            <p>{c.closeText}</p>
            {actions}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

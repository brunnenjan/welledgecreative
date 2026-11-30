"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import Header from "@/components/Header";
import { useI18n } from "@/components/providers/I18nProvider";
import { smoothScrollTo } from "@/lib/smoothScroll";
import styles from "./logo-branding.module.css";

type LogoText = { client: string; project: string; quote: string; author: string; role: string; alt: string };
type Step = { title: string; text: string };

const LOGO_DIR = "/assets/misc/logos";

/** Logos with a client voice in public/reviews.json. Texts: logoBrandingPage.logos.items.<key>. */
const FEATURED = [
  { key: "brisaBahia", src: `${LOGO_DIR}/brisa-bahia-logo.webp`, width: 337, height: 251, href: "/case-studies/brisa-bahia" },
  { key: "reutter", src: `${LOGO_DIR}/reutter-farms.webp`, width: 1871, height: 2508, href: undefined },
  { key: "wegmann", src: `${LOGO_DIR}/wegmann-unternehmensberatung.webp`, width: 2997, height: 1047, href: undefined },
  { key: "lisaMary", src: `${LOGO_DIR}/lisa-mary.webp`, width: 4000, height: 2667, href: undefined },
  { key: "einfachSchee", src: `${LOGO_DIR}/einfach-schee (1).webp`, width: 806, height: 571, href: undefined },
] as const;

/** Logos the repo has no description for yet: name and logo only. */
const MORE = [
  { name: "ATA Solo", src: `${LOGO_DIR}/ata-solo.webp`, width: 653, height: 652 },
  { name: "Freiheitszirkus", src: `${LOGO_DIR}/freiheitszirkus.webp`, width: 2061, height: 813 },
  { name: "Kulturerbe Fastnacht", src: `${LOGO_DIR}/kulturerbe-fastnacht.webp`, width: 400, height: 95 },
  { name: "Rocklore Irish Pub", src: `${LOGO_DIR}/rocklore.webp`, width: 1601, height: 1598 },
  { name: "Liquid Visions", src: `${LOGO_DIR}/logo-black.webp`, width: 488, height: 776 },
] as const;

function Arrow() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function LogoBrandingContent() {
  const { t, getValue, locale } = useI18n();
  const text = (key: string) => t(`logoBrandingPage.${key}`);
  const list = <T,>(key: string) => getValue<T[]>(`logoBrandingPage.${key}`) ?? [];

  const steps = list<Step>("process.steps");
  const deliverables = list<Step>("deliverables.items");
  const discoveryHref = `/${locale}/contact?type=discovery-call`;

  const highlightRef = useRef<HTMLSpanElement>(null);
  const highlightTextRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!highlightRef.current || !highlightTextRef.current) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: highlightRef.current,
          start: "top 95%",
          end: "bottom 80px",
          toggleActions: "play reverse play reverse",
        },
      });
      timeline
        .fromTo(highlightRef.current, { backgroundSize: "0% 100%" }, { backgroundSize: "100% 100%", duration: 0.6, ease: "power1.out" }, 0)
        .fromTo(highlightTextRef.current, { color: "#1a1a1a" }, { color: "#ffffff", duration: 0.6, ease: "power1.out" }, 0);
    });
    return () => media.revert();
  }, [locale]);

  const jump = (id: string) => (event: React.MouseEvent) => {
    event.preventDefault();
    smoothScrollTo(id);
  };

  return (
    <>
      <Header className={styles.header} />
      <main className={styles.page}>
        {/* Hero */}
        <section className={`${styles.wrap} ${styles.hero}`}>
          <div className={styles.heroInner}>
            <p className={styles.eyebrow}>
              <span className={styles.dot} />
              {text("hero.eyebrow")}
            </p>
            <h1>
              {text("hero.headline.prefix")}
              <br />
              <span key={locale} ref={highlightRef} className={styles.heroHighlight}>
                <span ref={highlightTextRef} className={styles.highlightText}>
                  {text("hero.headline.highlight")}
                </span>
              </span>
            </h1>
            <p className={styles.lead}>{text("hero.subheadline")}</p>
            <div className={styles.actions}>
              <Link href={discoveryHref} className="btn btn-primary">
                {text("hero.primaryCta")}
                <Arrow />
              </Link>
              <a href="#logos" onClick={jump("logos")} className={styles.textLink}>
                {text("hero.secondaryCta")}
                <Arrow />
              </a>
            </div>
            <p className={styles.proof}>{text("hero.proof")}</p>
          </div>
        </section>

        <nav className={`${styles.wrap} ${styles.jumpNav}`} aria-label={text("nav.label")}>
          {["logos", "process", "deliverables"].map((id) => (
            <a key={id} href={`#${id}`} onClick={jump(id)}>
              {text(`nav.${id}`)}
              <Arrow />
            </a>
          ))}
        </nav>

        {/* Logos */}
        <section id="logos" className={styles.softBand}>
          <div className={`${styles.wrap} ${styles.section}`}>
            <div className={styles.sectionHead}>
              <p className={styles.eyebrow}>
                <span className={styles.dot} />
                {text("logos.eyebrow")}
              </p>
              <h2>{text("logos.heading")}</h2>
              <p>{text("logos.intro")}</p>
            </div>

            <div className={styles.logoGrid}>
              {FEATURED.map((logo) => {
                const item = getValue<LogoText>(`logoBrandingPage.logos.items.${logo.key}`);
                if (!item) return null;
                return (
                  <figure key={logo.key} className={styles.logoCard}>
                    <div className={styles.logoStage}>
                      <Image
                        src={logo.src}
                        alt={item.alt}
                        width={logo.width}
                        height={logo.height}
                        sizes="(max-width: 700px) 85vw, (max-width: 1050px) 45vw, 380px"
                      />
                    </div>
                    <figcaption className={styles.logoBody}>
                      <h3>{item.client}</h3>
                      <p className={styles.project}>{item.project}</p>
                      <blockquote className={styles.quote}>
                        <p>{item.quote}</p>
                        <footer>
                          <strong>{item.author}</strong>
                          <span>{item.role}</span>
                        </footer>
                      </blockquote>
                      {logo.href && (
                        <Link href={`/${locale}${logo.href}`} className={styles.caseCta}>
                          {text("logos.caseStudyCta")}
                          <Arrow />
                        </Link>
                      )}
                    </figcaption>
                  </figure>
                );
              })}
            </div>

            <h3 className={styles.moreHeading}>{text("logos.moreHeading")}</h3>
            <ul className={styles.moreGrid}>
              {MORE.map((logo) => (
                <li key={logo.name}>
                  <figure className={styles.moreCard}>
                    <div className={styles.moreStage}>
                      <Image
                        src={logo.src}
                        alt={`${logo.name} Logo`}
                        width={logo.width}
                        height={logo.height}
                        sizes="(max-width: 700px) 70vw, (max-width: 1050px) 40vw, 220px"
                      />
                    </div>
                    <figcaption>
                      <strong>{logo.name}</strong>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Process */}
        <section id="process" className={styles.section}>
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <p className={styles.eyebrow}>
                <span className={styles.dot} />
                {text("process.eyebrow")}
              </p>
              <h2>{text("process.heading")}</h2>
              <p>{text("process.intro")}</p>
            </div>
            <ol className={styles.steps}>
              {steps.map((step, i) => (
                <li key={step.title}>
                  <span className={styles.stepNumber}>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Deliverables */}
        <section id="deliverables" className={styles.darkBand}>
          <div className={`${styles.wrap} ${styles.section}`}>
            <div className={styles.sectionHead}>
              <p className={styles.eyebrow}>
                <span className={styles.dot} />
                {text("deliverables.eyebrow")}
              </p>
              <h2>{text("deliverables.heading")}</h2>
              <p>{text("deliverables.intro")}</p>
            </div>
            <ul className={styles.deliverGrid}>
              {deliverables.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Closing */}
        <section className={`${styles.wrap} ${styles.closing}`}>
          <div className={styles.closingCard}>
            <p className={styles.eyebrow}>
              <span className={styles.dot} />
              {text("finalCta.eyebrow")}
            </p>
            <h2>{text("finalCta.heading")}</h2>
            <p className={styles.lead}>{text("finalCta.paragraph")}</p>
            <div className={styles.actions}>
              <Link href={discoveryHref} className="btn btn-primary">
                {text("finalCta.button")}
                <Arrow />
              </Link>
            </div>
            <span className={styles.closingEmail}>
              <a href="mailto:info@welledgecreative.com">info@welledgecreative.com</a>
            </span>
          </div>
        </section>
      </main>
    </>
  );
}

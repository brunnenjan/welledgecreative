"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./tour.module.css";

/**
 * Mockup of a page of its own for the Monte Plata Waterfalls & Buggy Tour, the biggest plan of the
 * Travelers Club week. Today the tour is one line on the homepage. Day, time, price, the tour line,
 * the review, the weekly plans and the FAQ answers are theirs (jointravelersclub.com, checked
 * 4 December 2026). Everything they don't say on the site is wrapped in <Fill> and shown as a
 * placeholder, to fill in with them. The Join buttons send nothing: they show the message that
 * would open in WhatsApp.
 */

const IMG = "/proposals/travelers-club";

const TOUR = { title: "Monte Plata Waterfalls & Buggy Tour", when: "Sunday", time: "7:00 AM", price: 5800 };

const WEEK: { day: string; plans: { title: string; time: string; price: number; unit?: string }[] }[] = [
  { day: "Monday", plans: [{ title: "Happy Hour", time: "7:00 PM", price: 100, unit: "per person" }] },
  { day: "Tuesday", plans: [{ title: "Paint Your Own Souvenir", time: "11:00 AM – 6:00 PM", price: 1500 }] },
  {
    day: "Wednesday",
    plans: [
      { title: "Paint Your Own Souvenir", time: "11:00 AM – 6:00 PM", price: 1500 },
      { title: "Salsa Class", time: "8:00 PM", price: 500 },
    ],
  },
  {
    day: "Thursday",
    plans: [
      { title: "Paint Your Own Souvenir", time: "11:00 AM – 6:00 PM", price: 1500 },
      { title: "Bachata Class", time: "8:00 PM", price: 500 },
    ],
  },
  {
    day: "Friday",
    plans: [
      { title: "Modern Santo Domingo City Tour", time: "10:00 AM", price: 1000 },
      { title: "Dominican History & Identity Walk", time: "4:00 PM", price: 1500 },
    ],
  },
  {
    day: "Saturday",
    plans: [
      { title: "Shopping Walk & Local Art", time: "10:00 AM", price: 1500 },
      { title: "Paint Your Own Souvenir", time: "11:00 AM – 6:00 PM", price: 1500 },
    ],
  },
  { day: "Sunday", plans: [{ title: TOUR.title, time: "7:00 AM departure", price: TOUR.price, unit: "per person" }] },
];

const rd = (n: number) => `RD$${n.toLocaleString("en-US")}`;

/** Text Travelers Club would still give us: shown as a placeholder. */
function Fill({ children }: { children: ReactNode }) {
  return (
    <mark className={styles.fill} title="To fill in with you">
      {children}
    </mark>
  );
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}

type Pick = { title: string; when: string; price: number };

export default function TourMockup({ font }: { font: string }) {
  const [pick, setPick] = useState<Pick | null>(null);
  const [people, setPeople] = useState(1);
  const [standalone, setStandalone] = useState(false);

  useEffect(() => setStandalone(window.self === window.top), []);

  useEffect(() => {
    if (!pick) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPick(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pick]);

  const join = (p: Pick) => {
    setPeople(1);
    setPick(p);
  };
  const joinTour = () => join({ title: TOUR.title, when: TOUR.when, price: TOUR.price });

  const message = pick
    ? `Hi Claudia, I'd like to join the ${pick.title} on ${pick.when}${people > 1 ? ` for ${people} people` : ""}.`
    : "";

  return (
    <div className={`${styles.site} ${font}`}>
      <p className={styles.demoBar}>
        Mockup by Well Edge Creative · <mark className={styles.fill}>Marked text</mark> is a placeholder, to fill in with you
      </p>

      <header className={styles.nav}>
        <a href="#top" aria-label="Travelers Club DR">
          <Image src={`${IMG}/logo.webp`} alt="" width={150} height={77} priority className={styles.logo} />
        </a>
        <nav className={styles.links} aria-label="Mockup navigation">
          <a href="#week">This week</a>
          <a href="#day">The tour</a>
          <span className={styles.lang}>ES</span>
        </nav>
        <a href="#week" className={styles.navCta}>
          Join the club
        </a>
      </header>

      {/* 1. What it is, when, what it costs, and how to join: all in the first screen */}
      <section id="top" className={`${styles.wrap} ${styles.hero}`}>
        <div className={styles.heroText}>
          <p className={styles.crumbs}>
            <a href="#week">Experiences</a> / Monte Plata
          </p>
          <p className={styles.kicker}>Every Sunday · Monte Plata</p>
          <h1>
            Waterfalls &amp; buggies
            <br />
            <em>in Monte Plata.</em>
          </h1>
          <p className={styles.intro}>
            Explore the waterfalls and ride a buggy through Monte Plata. <Fill>One or two lines on what makes this day special.</Fill>
          </p>
          <div className={styles.priceRow}>
            <div>
              <strong>{rd(TOUR.price)}</strong> per person
              <span className={styles.usd}>about US$ 90</span>
            </div>
            <div>
              <strong>Sunday</strong> {TOUR.time} departure
            </div>
          </div>
          <button type="button" className={styles.join} onClick={joinTour}>
            <WhatsAppIcon /> Join this tour
          </button>
          <p className={styles.joinNote}>Claudia confirms your spot on WhatsApp.</p>
        </div>
        <div className={styles.heroImg}>
          <Image src={`${IMG}/river.webp`} alt="A Travelers Club group ready for an outdoor day" fill priority sizes="(max-width: 900px) 100vw, 45vw" />
          <span className={styles.photoTag}>Your waterfall and buggy photos go here</span>
        </div>
      </section>

      {/* 2. The facts people ask before they pay */}
      <section className={styles.wrap}>
        <dl className={styles.facts}>
          <div>
            <dt>When</dt>
            <dd>Every Sunday</dd>
          </div>
          <div>
            <dt>Departure</dt>
            <dd>7:00 AM</dd>
          </div>
          <div>
            <dt>Back in the city</dt>
            <dd>
              <Fill>around 5:00 PM</Fill>
            </dd>
          </div>
          <div>
            <dt>Meeting point</dt>
            <dd>
              <Fill>Where we meet</Fill>
            </dd>
          </div>
          <div>
            <dt>Language</dt>
            <dd>
              <Fill>English &amp; Spanish</Fill>
            </dd>
          </div>
          <div>
            <dt>Group</dt>
            <dd>
              <Fill>up to 12 people</Fill>
            </dd>
          </div>
        </dl>
      </section>

      {/* 3. The day, hour by hour, and what's included */}
      <section id="day" className={`${styles.wrap} ${styles.section} ${styles.dayGrid}`}>
        <div>
          <p className={styles.kicker}>How the day goes</p>
          <h2>
            One Sunday, <em>start to finish.</em>
          </h2>
          <ol className={styles.timeline}>
            <li>
              <span className={styles.time}>7:00 AM</span>
              <h3>Departure</h3>
              <p>
                We leave together from <Fill>the meeting point in Santo Domingo</Fill>.
              </p>
            </li>
            <li>
              <span className={styles.time}>
                <Fill>Time</Fill>
              </span>
              <h3>Buggy ride</h3>
              <p>
                Ride a buggy through Monte Plata. <Fill>How long, and who drives.</Fill>
              </p>
            </li>
            <li>
              <span className={styles.time}>
                <Fill>Time</Fill>
              </span>
              <h3>The waterfalls</h3>
              <p>
                Explore the waterfalls. <Fill>Time to swim, how far you walk.</Fill>
              </p>
            </li>
            <li>
              <span className={styles.time}>
                <Fill>Time</Fill>
              </span>
              <h3>Food</h3>
              <p>
                <Fill>What and where we eat.</Fill>
              </p>
            </li>
            <li>
              <span className={styles.time}>
                <Fill>Time</Fill>
              </span>
              <h3>Back in Santo Domingo</h3>
              <p>
                <Fill>Where the bus drops you off.</Fill>
              </p>
            </li>
          </ol>
        </div>
        <aside className={styles.lists}>
          <div className={styles.listCard}>
            <h3>Included</h3>
            <ul>
              <li>Buggy ride through Monte Plata</li>
              <li>The waterfalls</li>
              <li>
                <Fill>Transport from and to Santo Domingo</Fill>
              </li>
              <li>
                <Fill>Food</Fill>
              </li>
              <li>
                <Fill>A host from Travelers Club</Fill>
              </li>
            </ul>
          </div>
          <div className={`${styles.listCard} ${styles.bring}`}>
            <h3>Bring along</h3>
            <ul>
              <li>
                <Fill>Swimwear and a towel</Fill>
              </li>
              <li>
                <Fill>Shoes that can get wet</Fill>
              </li>
              <li>
                <Fill>Sunscreen</Fill>
              </li>
              <li>
                <Fill>Some cash for drinks</Fill>
              </li>
            </ul>
          </div>
        </aside>
      </section>

      {/* 4. Who comes along, in their own words */}
      <section className={styles.mint}>
        <div className={`${styles.wrap} ${styles.section} ${styles.people}`}>
          <div className={styles.peopleImg}>
            <Image src={`${IMG}/group-ocean.webp`} alt="Travelers Club members sharing a meal together by the sea" fill sizes="(max-width: 900px) 100vw, 40vw" />
          </div>
          <div>
            <p className={styles.kicker}>Who comes along</p>
            <h2>
              You don&apos;t have to <em>know anyone.</em>
            </h2>
            <p className={styles.text}>Solo, with a friend, or new to it all. Travelers, locals, newcomers and long-time residents are welcome.</p>
            <figure className={styles.review}>
              <span className={styles.stars} aria-label="5 out of 5 stars">
                ★★★★★
              </span>
              <blockquote>This trip was so memorable!! Would highly recommend! The views, buggies and food were amazing!!</blockquote>
              <figcaption>Buggy trip · Traveler review via WhatsApp</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 5. Good to know */}
      <section className={`${styles.wrap} ${styles.section} ${styles.faqGrid}`}>
        <div>
          <p className={styles.kicker}>Good to know</p>
          <h2>
            Before we <em>head out.</em>
          </h2>
        </div>
        <div className={styles.faq}>
          <details open>
            <summary>How do I book?</summary>
            <p>Tap Join, choose how many you are, and send the message to Claudia on WhatsApp. She confirms your spot and shares the details.</p>
          </details>
          <details>
            <summary>Do I need to drive the buggy myself?</summary>
            <p>
              <Fill>Your answer, for example whether you can share a buggy.</Fill>
            </p>
          </details>
          <details>
            <summary>What if it rains, or I can&apos;t come?</summary>
            <p>
              <Fill>Your rules for weather and cancelling.</Fill>
            </p>
          </details>
          <details>
            <summary>Is it for tourists only?</summary>
            <p>Not at all. Travelers, locals, newcomers, and long-time residents are welcome. The idea is to connect through shared experiences.</p>
          </details>
        </div>
      </section>

      {/* 6. The week, kept up to date by Claudia */}
      <section id="week" className={styles.cream}>
        <div className={`${styles.wrap} ${styles.section}`}>
          <div className={styles.weekHead}>
            <div>
              <p className={styles.kicker}>This week at Travelers Club</p>
              <h2>
                More plans, <em>more people.</em>
              </h2>
            </div>
            <p className={styles.weekNote}>Updated by Claudia every week, right from her phone.</p>
          </div>
          <div className={styles.agenda}>
            {WEEK.map((d) => (
              <div key={d.day} className={styles.agendaDay}>
                <h3>{d.day}</h3>
                <ul>
                  {d.plans.map((p) => {
                    const current = p.title === TOUR.title;
                    return (
                      <li key={p.title} className={`${styles.plan} ${current ? styles.current : ""}`}>
                        <span className={styles.planTitle}>
                          {p.title}
                          {current && <span className={styles.here}>This page</span>}
                        </span>
                        <span className={styles.planTime}>{p.time}</span>
                        <span className={styles.planPrice}>
                          <strong>{rd(p.price)}</strong>
                          {p.unit ? ` ${p.unit}` : ""}
                        </span>
                        <button type="button" className={styles.planJoin} onClick={() => join({ title: p.title, when: d.day, price: p.price })}>
                          Join
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Close */}
      <section className={styles.navy}>
        <div className={`${styles.wrap} ${styles.section} ${styles.closing}`}>
          <h2>
            Strangers once.
            <br />
            <em>Good stories forever.</em>
          </h2>
          <button type="button" className={`${styles.join} ${styles.joinLight}`} onClick={joinTour}>
            <WhatsAppIcon /> Join Sunday&apos;s tour
          </button>
        </div>
      </section>

      <footer className={`${styles.wrap} ${styles.footer}`}>
        <Image src={`${IMG}/logo.webp`} alt="Travelers Club DR" width={110} height={57} />
        <p>© 2026 Travelers Club · Santo Domingo, Dominican Republic</p>
      </footer>

      {/* On phones the price and the button stay in reach */}
      <div className={styles.stickyBar}>
        <span>
          <strong>{rd(TOUR.price)}</strong> · Sunday 7:00 AM
        </span>
        <button type="button" className={styles.join} onClick={joinTour}>
          Join
        </button>
      </div>

      {pick && (
        <div className={styles.sheetBack} onClick={() => setPick(null)}>
          <div className={styles.sheet} role="dialog" aria-modal="true" aria-label={`Join ${pick.title}`} onClick={(e) => e.stopPropagation()}>
            <button type="button" className={styles.close} onClick={() => setPick(null)} aria-label="Close">
              ×
            </button>
            <p className={styles.kicker}>{pick.when}</p>
            <h3>{pick.title}</h3>
            <div className={styles.counter}>
              <span>How many are you?</span>
              <div>
                <button type="button" onClick={() => setPeople((n) => Math.max(1, n - 1))} aria-label="One less">
                  −
                </button>
                <output aria-live="polite">{people}</output>
                <button type="button" onClick={() => setPeople((n) => Math.min(10, n + 1))} aria-label="One more">
                  +
                </button>
              </div>
            </div>
            <p className={styles.total}>
              Total <strong>{rd(pick.price * people)}</strong>
            </p>
            <div className={styles.bubble}>
              <span>Your message to Claudia</span>
              <p>{message}</p>
            </div>
            <button type="button" className={styles.join} onClick={() => setPick(null)}>
              <WhatsAppIcon /> Open WhatsApp
            </button>
            <p className={styles.sheetNote}>In this mockup nothing is sent. On the live site this opens WhatsApp with the message ready.</p>
          </div>
        </div>
      )}

      {standalone && (
        <Link className={styles.back} href="/en/proposals/travelers-club#mockup">
          ← Proposal
        </Link>
      )}
    </div>
  );
}

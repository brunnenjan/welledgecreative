"use client";

import { type FormEvent, type RefObject, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ADD_ONS, INCLUDED, MONTHS, REVIEWS, ROOM_FACTS } from "../homepage/data";
import ForKary from "./ForKary";
import Lightbox, { type Open } from "./Lightbox";
import RoomShow, { type Choice } from "./RoomShow";
import { BAY_PHOTOS, GALLERY, ROOM_PHOTOS, SUITE_PHOTOS } from "./photos";
import s from "./stays.module.css";

/**
 * Second proposal for Brisa Bahía (December 2026): a booking page for secluded stays. The order
 * serves the booking first: dates on the opening picture (the layout Kary pointed to, built with
 * their own film), then rooms, what a stay holds, the feeling of a day, proof, and the way in
 * further down. They already have a booking system; until its link is known, BOOKING_URL stays empty
 * and the last step offers a request by email instead. Facts and photos are Brisa Bahía's own;
 * what was only said about retreats, or is unknown for stays, is marked "to confirm".
 */
const IMG = "/proposals/brisa-bahia";
/** The address of their booking system. When it is set, the chosen dates are handed over to it. */
const BOOKING_URL = "";

const WAY = [
  { k: "Step one", title: "Fly to Medellín", text: "An international flight you would book anyway. Most travellers sleep one night in the city." },
  { k: "Step two · about 1 hour", title: "A short flight to the coast", text: "From Olaya Herrera, the in-city airport. Flights go to Acandí Monday to Friday, charter flights to Capurganá on Mondays and Fridays." },
  { k: "Step three", title: "The last stretch is water", text: "From Acandí about twenty minutes by boat into the bay, from Capurganá five to ten. Boats also leave Necoclí for Capurganá every morning." },
  { k: "Arrival", title: "No road reaches us. That is the point.", text: "You step off the boat between jungle and sea. Nobody arrives here by accident." },
];

const DAY = [
  { img: "yoga-deck", time: "Early", title: "Wake to birds and surf", text: "Coffee, then the deck above the water. Stretch, read or do nothing at all." },
  { img: "season-reef", time: "Midday", title: "Into the sea", text: "Swim in the bay. Snorkeling over the reef in front of it when the water is calm." },
  { img: "photos/porch-hammock", time: "Afternoon", title: "Into the jungle", text: "Walk to a hidden beach or a waterfall, or stay in the hammock and let the monkeys do the talking." },
  { img: "photos/sunset-coast", time: "Evening", title: "From the kitchen to the dark", text: "Nhung cooks with what grows here. Then night falls, with the sound of the sea and no traffic at all." },
];

const ANY = "Any room";
const CHOICES: Choice[] = [
  { id: "Eco-Bungalow Suite", name: "Eco-Bungalow Suites", line: "4 suites · up to 4 guests each", facts: ["Two beds", "Tall open-beam ceiling", "Veranda with hammock", "Garden and sea"], text: "White walls, dark timber and room to breathe. Two beds under a high roof, the door open to the garden and a veranda toward the water.", max: 4, photos: SUITE_PHOTOS },
  { id: "Eco-Bungalow Room", name: "Eco-Bungalow Rooms", line: "4 private rooms · up to 2 guests each", facts: ["Own balcony", "Hammock", "Ocean view", "Windows to the palms"], text: "Raised to catch the breeze. A quiet room for one or two, with the sea in the windows and a hammock outside the door.", max: 2, photos: ROOM_PHOTOS },
  { id: "The whole bay", name: "The whole bay", line: "All 8 bungalows · up to 24 guests", facts: ["Only your people", "Shala and yoga deck", "Spa area and pool", "For gatherings and retreats"], text: "Every bungalow for one group: a family gathering, a circle of friends, or a retreat.", max: 24, photos: BAY_PHOTOS },
];

const BEYOND = [
  { img: "photos/breakfast-sea", name: "From the kitchen", text: "Nhung cooks with fruit and greens that grow around you. Gluten-free; vegetarian and vegan as standard." },
  { img: "photos/meditation", name: "Body and rest", text: "Yoga shala and deck, spa area, cold plunge and pool." },
  { img: "season-reef", name: "Out into the bay", text: "Jungle walks to beaches and natural pools. Snorkeling, diving, surfing and more." },
];

const FOOD = ["photos/breakfast-tray", "photos/lunch-plate", "photos/lunch-bowl", "fruit"];

const KNOW: { q: string; a: string; confirm?: boolean }[] = [
  { q: "How do I book?", a: "Choose your room and dates on this page. Rates, free rooms and payment come from our booking system." },
  { q: "How do I get here?", a: "Fly to Medellín, take the short flight to Acandí or Capurganá, then the boat into the bay. From most US cities that means one night in Medellín and arriving the next morning." },
  { q: "Do you pick me up?", a: "Tell us your flights and we agree on pickup, the hotel night in Medellín and the boat.", confirm: true },
  { q: "What if my flight is delayed?", a: "There is more than one way in: Acandí on weekdays, charter flights to Capurganá, and morning boats from Necoclí." },
  { q: "What is included in a night?", a: "Your bungalow. Meals and what else a night includes will stand here with the rates.", confirm: true },
  { q: "Check-in, check-out, minimum stay?", a: "Times and minimum stay will stand here.", confirm: true },
  { q: "Payment and cancellation?", a: "Deposit, payment and cancellation terms will stand here.", confirm: true },
  { q: "Air conditioning and hot water?", a: "No. Tall ceilings, a fan over every bed and almost always a breeze." },
  { q: "Is there Wi-Fi?", a: "Yes, there is Wi-Fi. The power is solar." },
  { q: "Cash and extra costs?", a: "There are no ATMs in the area, so bring cash for trail entry fees, boat taxis and extras. Boat transfers have a luggage weight limit." },
  { q: "What is the weather like?", a: "Warm all year, 24 to 30 °C, sea around 28 to 29 °C. December to April is drier; May to November brings bright mornings and some afternoon rain." },
  { q: "Is it safe?", a: "Capurganá is considered one of the safest destinations on Colombia's Caribbean coast, and the owners live on site.", confirm: true },
];

/** Which step of a tall section with a sticky stage is on screen. */
function useStep(ref: RefObject<HTMLElement | null>, count: number) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total <= 0 ? 0 : Math.min(1, Math.max(0, -r.top / total));
      el.style.setProperty("--p", p.toFixed(4));
      setStep(Math.min(count - 1, Math.floor(p * count)));
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(raf);
    };
  }, [ref, count]);
  return step;
}

type Stay = { room: string; from: string; to: string; adults: number; children: number };

const iso = (ms: number) => new Date(ms).toISOString().slice(0, 10);
const nice = (d: string) => (d ? new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : "");
const nights = (from: string, to: string) => (from && to ? Math.round((Date.parse(to) - Date.parse(from)) / 86400000) : 0);

function summary(stay: Stay) {
  const n = nights(stay.from, stay.to);
  const guests = stay.adults + stay.children;
  const when = n > 0 ? `${nice(stay.from)} to ${nice(stay.to)}, ${n} ${n === 1 ? "night" : "nights"}` : "Dates open";
  return `${stay.room} · ${when} · ${guests} ${guests === 1 ? "guest" : "guests"}`;
}

/** The booking bar: the same five choices at the opening and at the end, one shared state. */
function BookingBar({ stay, set, today, onCheck }: { stay: Stay; set: (patch: Partial<Stay>) => void; today: string; onCheck: () => void }) {
  const choice = CHOICES.find((c) => c.id === stay.room);
  const guests = stay.adults + stay.children;
  const fits = CHOICES.find((c) => c.max >= guests);
  return (
    <form
      className={s.bar}
      aria-label="Check availability"
      onSubmit={(e) => {
        e.preventDefault();
        onCheck();
      }}
    >
      <label className={s.barRoom}>
        <span>Room</span>
        <select value={stay.room} onChange={(e) => set({ room: e.target.value })}>
          <option>{ANY}</option>
          {CHOICES.map((c) => (
            <option key={c.id}>{c.id}</option>
          ))}
        </select>
      </label>
      <label>
        <span>Check in</span>
        <input type="date" value={stay.from} min={today || undefined} required onChange={(e) => set({ from: e.target.value })} />
      </label>
      <label>
        <span>Check out</span>
        <input type="date" value={stay.to} min={stay.from ? iso(Date.parse(stay.from) + 86400000) : today || undefined} required onChange={(e) => set({ to: e.target.value })} />
      </label>
      <label className={s.barSmall}>
        <span>Adults</span>
        <select value={stay.adults} onChange={(e) => set({ adults: Number(e.target.value) })}>
          {Array.from({ length: 24 }, (_, i) => i + 1).map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      <label className={s.barSmall}>
        <span>Children</span>
        <select value={stay.children} onChange={(e) => set({ children: Number(e.target.value) })}>
          {Array.from({ length: 13 }, (_, i) => i).map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      <button type="submit">Check availability</button>
      {choice && guests > choice.max && (
        <p role="status">
          The {choice.id} sleeps up to {choice.max}.{" "}
          {fits ? (
            <button type="button" onClick={() => set({ room: fits.id })}>Switch to {fits.id}</button>
          ) : (
            "For larger groups, write to us."
          )}
        </p>
      )}
    </form>
  );
}

/**
 * The step after the bar. With their booking system connected, it continues there; in this draft it
 * says so and offers the request by email.
 */
function BookingStep({ stay, dialog }: { stay: Stay; dialog: RefObject<HTMLDialogElement | null> }) {
  const [sent, setSent] = useState(false);
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [summary(stay), `Adults: ${stay.adults}, children: ${stay.children}`, "", String(data.get("note") ?? ""), "", String(data.get("name") ?? "")].join("\n");
    window.location.href = `mailto:info@brisabahia.com?subject=${encodeURIComponent("Stay request, Brisa Bahía")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const handover = `${BOOKING_URL}?${new URLSearchParams({ checkin: stay.from, checkout: stay.to, adults: String(stay.adults), children: String(stay.children), room: stay.room })}`;
  return (
    <dialog ref={dialog} className={s.dialog} aria-labelledby="step-title" onClose={() => setSent(false)}>
      <button type="button" className={s.close} onClick={() => dialog.current?.close()} aria-label="Close">×</button>
      <p className={s.kicker}>Your stay</p>
      <h3 id="step-title">{summary(stay)}</h3>
      {BOOKING_URL ? (
        <a className={s.gold} href={handover}>Continue to booking</a>
      ) : (
        <p className={s.handover}>
          <strong>On the live site, this step opens your booking system with these dates.</strong> Free rooms, rates and
          payment come from there. In this draft nothing is booked.
        </p>
      )}
      <form onSubmit={send}>
        <p>Prefer to ask first? Write to Kary and Nhung.</p>
        <input type="text" name="name" placeholder="Your name" aria-label="Your name" required />
        <textarea name="note" rows={3} placeholder="Flights, wishes, questions" aria-label="Your message" />
        <button type="submit">{sent ? "Your email draft is open" : "Send as email"}</button>
      </form>
    </dialog>
  );
}

/**
 * The opening film: a short loop cut from Brisa Bahía's own header film. The still shows first; the
 * film is left out for visitors who ask for less motion or less data, and it can be paused.
 */
function HeroFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState("");
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const upright = window.matchMedia("(max-width: 860px) and (orientation: portrait)").matches;
    setSrc(`${IMG}/video/hero-drone${upright ? "-portrait" : ""}.mp4`);
  }, []);

  useEffect(() => {
    const el = video.current;
    if (!el || !src) return;
    el.muted = true;
    el.play().catch(() => {});
  }, [src]);

  return (
    <>
      <Image src={`${IMG}/video/hero-drone-poster.webp`} alt="Brisa Bahía from the air: bungalows between rainforest and the Caribbean" fill priority sizes="100vw" className={s.openingImg} />
      {src && (
        <>
          <video ref={video} className={`${s.film} ${playing ? s.on : ""}`} src={src} muted loop playsInline autoPlay preload="auto" aria-hidden="true" onPlaying={() => setPlaying(true)} />
          <button
            type="button"
            className={s.pause}
            onClick={() => {
              const el = video.current;
              if (!el) return;
              if (el.paused) {
                el.play().catch(() => {});
              } else {
                el.pause();
                setPlaying(true);
              }
              setPaused(el.paused);
            }}
          >
            {paused ? "Play film" : "Pause film"}
          </button>
        </>
      )}
    </>
  );
}

/** The way in: the flight, then the last stretch by boat in a magnified inset. */
function WayMap({ step }: { step: number }) {
  const on = (n: number) => (step >= n ? s.on : "");
  return (
    <svg className={s.map} viewBox="0 0 420 520" role="img" aria-label="Map: a flight from Medellín to Acandí or Capurganá, then a boat to Brisa Bahía">
      <text x="180" y="24" className={s.mapSea}>CARIBBEAN SEA</text>
      <text x="4" y="120" className={s.mapSea}>PANAMA</text>
      <text x="96" y="430" className={s.mapSea}>COLOMBIA</text>
      <path className={`${s.mapLine} ${on(1)}`} pathLength={1} d="M341 452Q170 330 70 180" />
      <circle cx="341" cy="452" r="5" className={s.mapDot} />
      <text x="330" y="478" textAnchor="end">Medellín</text>
      <circle cx="70" cy="180" r="4" className={s.mapDot} />
      <text x="82" y="198">Acandí</text>
      <text x="82" y="214" className={s.mapSmall}>or Capurganá</text>
      <path className={s.mapLink} d="M74 176 208 118" />
      <circle cx="290" cy="130" r="92" className={s.mapInset} />
      <text x="290" y="62" textAnchor="middle" className={s.mapSmall}>BY BOAT</text>
      <path className={`${s.mapLine} ${on(2)}`} pathLength={1} d="M344 186Q318 138 268 118" />
      <circle cx="344" cy="186" r="4" className={s.mapDot} />
      <text x="336" y="206" textAnchor="end">Acandí</text>
      <path className={`${s.mapLine} ${on(2)}`} pathLength={1} d="M236 90Q256 96 266 112" />
      <circle cx="236" cy="90" r="4" className={s.mapDot} />
      <text x="248" y="86">Capurganá</text>
      <circle cx="268" cy="118" r="7" className={`${s.mapBay} ${on(3)}`} />
      <text x="282" y="124" className={s.mapGold}>Brisa Bahía</text>
    </svg>
  );
}

export default function StaysContent({ fonts }: { fonts: string }) {
  const way = useRef<HTMLElement>(null);
  const day = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const wayStep = useStep(way, WAY.length);
  const dayStep = useStep(day, DAY.length);
  const [month, setMonth] = useState(0);
  const [stay, setStay] = useState<Stay>({ room: ANY, from: "", to: "", adults: 2, children: 0 });
  const [today, setToday] = useState("");
  const [view, setView] = useState<Open>(null);
  const [bar, setBar] = useState(false);

  useEffect(() => setToday(iso(Date.now() - new Date().getTimezoneOffset() * 60000)), []);

  // The short booking bar follows the guest once the opening is gone, and steps aside at the last one.
  useEffect(() => {
    const update = () => {
      const book = document.getElementById("book")?.getBoundingClientRect();
      const kary = document.getElementById("kary")?.getBoundingClientRect();
      const atEnd = !!book && book.top < window.innerHeight * 0.7 && book.bottom > 0;
      const atNotes = !!kary && kary.top < window.innerHeight * 0.7;
      setBar(window.scrollY > window.innerHeight * 0.85 && !atEnd && !atNotes);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // A check-out that no longer follows the check-in moves two nights behind it.
  const set = (patch: Partial<Stay>) =>
    setStay((v) => {
      const next = { ...v, ...patch };
      if (patch.from && next.to && next.to <= next.from) next.to = iso(Date.parse(next.from) + 2 * 86400000);
      return next;
    });

  const open = () => dialog.current?.showModal();
  const toDates = () => {
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
  };
  const check = () => {
    if (nights(stay.from, stay.to) > 0) open();
    else toDates();
  };
  const pick = (room: string) => {
    set({ room });
    if (nights(stay.from, stay.to) > 0) open();
    else toDates();
  };

  return (
    <div className={`${s.site} ${fonts}`}>
      {/* The site's cookie banner is not part of this draft. */}
      <style>{".cookie-banner{display:none!important}"}</style>

      {/* 1. The opening: their bay on film, and the dates right on it */}
      <section id="top" className={s.opening}>
        <HeroFilm />
        <div className={s.shade} />
        <header className={s.nav}>
          <a href="#top" className={s.brand}>
            <Image src={`${IMG}/brisa-mark-gold.svg`} alt="" width={46} height={46} priority unoptimized />
            <span>Brisa Bahía</span>
          </a>
          <nav aria-label="Page">
            <a href="#rooms">Rooms</a>
            <a href="#experiences">Experiences</a>
            <a href="#gallery">Gallery</a>
            <a href="#way">Getting here</a>
          </nav>
          <em>Capurganá, Colombia</em>
          <a href="#book" className={s.navCta}>Book now</a>
        </header>
        <div className={s.reveal}>
          <p className={s.welcome}>Welcome to Brisa Bahía</p>
          <h1>Stay where no road goes.</h1>
          <p>A secluded bay on Colombia&apos;s Caribbean coast, between rainforest and sea.</p>
          <a href="#rooms" className={s.ghost}>Discover rooms</a>
        </div>
        <div className={s.heroBar}>
          <BookingBar stay={stay} set={set} today={today} onCheck={open} />
        </div>
      </section>

      {/* 2. The rooms, at the centre */}
      <section id="rooms" className={s.roomsBand}>
        <div className={s.wrap}>
          <div className={s.roomsHead}>
            <div>
              <p className={s.kicker}>Suites and rooms</p>
              <h2>Choose your place by the sea.</h2>
            </div>
            <ul>
              <li><strong>8</strong>bungalows</li>
              <li><strong>0</strong>roads in</li>
              <li><strong>100%</strong>solar</li>
            </ul>
          </div>
          {CHOICES.map((c, i) => (
            <RoomShow key={c.id} room={c} flip={i % 2 === 1} onView={(index) => setView({ photos: c.photos, index })} onPick={() => pick(c.id)} />
          ))}
          <p className={s.every}>In every bungalow</p>
          <ul className={s.chips}>
            {ROOM_FACTS.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. What this place is, in one breath */}
      <section className={s.intro}>
        <Image src={`${IMG}/photos/sunset-coast.webp`} alt="" fill sizes="100vw" />
        <div className={s.wrap}>
          <p className={s.kicker}>Brisa Bahía, Bahía El Aguacate</p>
          <h2>More than a place to sleep.</h2>
          <p>A bay you reach by boat. No traffic, no crowds. Sea, rain, birds, monkeys, wind.</p>
          <figure>
            <blockquote>&ldquo;{REVIEWS[1].text}&rdquo;</blockquote>
            <figcaption>{REVIEWS[1].name}</figcaption>
          </figure>
        </div>
      </section>

      {/* 4. What a stay holds */}
      <section id="experiences" className={s.beyond}>
        <div className={s.wrap}>
          <p className={s.kicker}>The Brisa experience</p>
          <h2>Beyond your room.</h2>
          <div className={s.cards}>
            {BEYOND.map((b) => (
              <article key={b.name}>
                <div className={s.cardImg}>
                  <Image src={`${IMG}/${b.img}.webp`} alt="" fill sizes="(max-width: 860px) 100vw, 33vw" />
                </div>
                <h3>{b.name}</h3>
                <p>{b.text}</p>
              </article>
            ))}
          </div>
          <div className={s.food}>
            {FOOD.map((f) => (
              <div key={f}>
                <Image src={`${IMG}/${f}.webp`} alt="Food from Brisa Bahía" fill sizes="(max-width: 860px) 50vw, 25vw" />
              </div>
            ))}
          </div>
          <p className={s.todo}>Which meals and activities come with a night: to confirm</p>
        </div>
      </section>

      {/* 5. The feeling: one day, told while scrolling */}
      <section id="day" ref={day} className={s.story}>
        <div className={s.stage}>
          {DAY.map((d, i) => (
            <div key={d.img} className={`${s.layer} ${dayStep === i ? s.on : ""}`}>
              <Image src={`${IMG}/${d.img}.webp`} alt="" fill sizes="100vw" />
            </div>
          ))}
          <div className={s.shade} />
          <div className={`${s.wrap} ${s.dayText}`}>
            <p className={s.kicker}>One day in the bay</p>
            <div className={s.steps}>
              {DAY.map((d, i) => (
                <div key={d.title} className={`${s.step} ${i === dayStep ? s.on : ""}`}>
                  <span>{d.time}</span>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </div>
              ))}
            </div>
            <ol className={s.clock} aria-hidden="true">
              {DAY.map((d, i) => (
                <li key={d.time} className={i === dayStep ? s.on : ""}>{d.time}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 6. Pictures and voices */}
      <section id="gallery" className={s.galleryBand}>
        <div className={s.wrap}>
          <p className={s.kicker}>Impressions</p>
          <h2>The bay, picture by picture.</h2>
          <div className={s.mosaic}>
            {GALLERY.map((g, i) => (
              <button key={g.src} type="button" onClick={() => setView({ photos: GALLERY, index: i })} aria-label={`Enlarge: ${g.alt}`}>
                <Image src={g.src} alt={g.alt} fill sizes="(max-width: 860px) 50vw, 25vw" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className={s.panorama}>
        <Image src={`${IMG}/photos/couple-sunset.webp`} alt="Two guests watching the evening sky over the sea" fill sizes="100vw" />
        <p className={s.script}>Stay a little longer</p>
      </div>

      <section className={`${s.wrap} ${s.section} ${s.reviews}`}>
        <p className={s.kicker}>From people who stayed</p>
        <div>
          {REVIEWS.map((r) => (
            <figure key={r.name}>
              <blockquote>&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption>{r.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* When, and what to do */}
      <section className={`${s.wrap} ${s.section}`}>
        <p className={s.kicker}>When to come</p>
        <h2>There is no bad month. Only different ones.</h2>
        <div className={s.months}>
          {MONTHS.map((m, i) => (
            <button key={m.m} type="button" aria-pressed={month === i} onClick={() => setMonth(i)}>{m.m}</button>
          ))}
        </div>
        <p className={s.monthLine} aria-live="polite">{MONTHS[month].line}</p>
        <div className={s.outings}>
          <div>
            <h3>Days out nearby</h3>
            <ul className={s.walks}>
              {INCLUDED.map((x) => (
                <li key={x.name}><strong>{x.name}</strong>{x.text}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Add to your stay</h3>
            <ul className={s.chips}>
              {ADD_ONS.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <p className={s.todo}>Prices and what is included: to confirm</p>
          </div>
        </div>
      </section>

      {/* The way in: further down, once the stay is wanted */}
      <section id="way" ref={way} className={`${s.story} ${s.way}`}>
        <div className={s.stage}>
          {["", "between", "photos/boats-dock", "photos/aerial-bay"].map((img, i) =>
            img ? (
              <div key={img} className={`${s.layer} ${wayStep === i ? s.on : ""}`}>
                <Image src={`${IMG}/${img}.webp`} alt="" fill sizes="100vw" />
              </div>
            ) : null,
          )}
          <div className={s.sideShade} />
          <div className={`${s.wrap} ${s.wayGrid}`}>
            <div>
              <p className={s.kicker}>The journey</p>
              <h2>Two flights and a boat ride.</h2>
              <div className={s.steps}>
                {WAY.map((w, i) => (
                  <div key={w.title} className={`${s.step} ${i === wayStep ? s.on : ""}`}>
                    <span>{w.k}</span>
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <WayMap step={wayStep} />
          </div>
          <i className={s.progress} />
        </div>
      </section>

      {/* Before you book */}
      <section id="know" className={s.know}>
        <div className={`${s.wrap} ${s.split} ${s.top}`}>
          <div>
            <p className={s.kicker}>Before you book</p>
            <h2>Everything you need to know.</h2>
            <p className={s.text}>A remote place rewards a little planning.</p>
            <ol className={s.route}>
              <li><strong>Medellín</strong>one night in the city</li>
              <li><strong>Acandí or Capurganá</strong>about 1 hour by plane</li>
              <li><strong>Brisa Bahía</strong>5 to 20 minutes by boat</li>
            </ol>
          </div>
          <div className={s.qa}>
            {KNOW.map((k, i) => (
              <details key={k.q} open={i === 0}>
                <summary>{k.q}</summary>
                <p>{k.a}</p>
                {k.confirm && <p className={s.todo}>To confirm with Kary</p>}
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Book */}
      <section id="book" className={s.book}>
        <Image src={`${IMG}/photos/night-moon.webp`} alt="" fill sizes="100vw" />
        <div className={s.shade} />
        <div className={s.bookInner}>
          <p className={s.script}>Your turn</p>
          <h2>When would you like to arrive?</h2>
          <BookingBar stay={stay} set={set} today={today} onCheck={open} />
          <p className={s.bookLine} aria-live="polite">{summary(stay)}</p>
          <ol>
            <li>Pick room and dates</li>
            <li>See rates and book in our booking system</li>
            <li>Plan your flights and boat with us</li>
          </ol>
        </div>
      </section>

      <footer className={s.footer}>
        <Image src={`${IMG}/brisa-lockup-gold.svg`} alt="Brisa Bahía" width={200} height={108} unoptimized />
        <p>Bahía El Aguacate · Capurganá, Chocó, Colombia</p>
        <a href="mailto:info@brisabahia.com">info@brisabahia.com</a>
      </footer>

      <ForKary />

      <Lightbox open={view} onClose={() => setView(null)} />

      <BookingStep stay={stay} dialog={dialog} />

      <div className={`${s.floating} ${bar ? s.on : ""}`} aria-hidden={!bar}>
        <span>{summary(stay)}</span>
        <button type="button" tabIndex={bar ? 0 : -1} onClick={check}>Check availability</button>
      </div>
    </div>
  );
}

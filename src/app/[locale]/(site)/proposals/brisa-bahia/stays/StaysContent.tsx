"use client";

import { type FormEvent, type RefObject, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ADD_ONS, INCLUDED, KITCHEN, MONTHS, REVIEWS, ROOMS, ROOM_FACTS } from "../homepage/data";
import ForKary from "./ForKary";
import s from "./stays.module.css";

/**
 * Second proposal for Brisa Bahía (December 2026): a booking page for secluded stays, told as the
 * guest's journey while scrolling: the call, the crossing, the arrival, a day, a room, the booking.
 * Facts and photos are Brisa Bahía's own (first proposal, November 2026). What was only said about
 * retreats, or is unknown for stays, is marked "to confirm". The booking form sends nothing to us: it
 * opens an email draft to Brisa Bahía.
 */
const IMG = "/proposals/brisa-bahia";

const WAY = [
  { k: "Step one", title: "Fly to Medellín", text: "An international flight you would book anyway. Most travellers sleep one night in the city." },
  { k: "Step two · about 1 hour", title: "A short flight to the coast", text: "From Olaya Herrera, the in-city airport. Flights go to Acandí Monday to Friday, charter flights to Capurganá on Mondays and Fridays." },
  { k: "Step three", title: "The last stretch is water", text: "From Acandí about twenty minutes by boat into the bay, from Capurganá five to ten. Boats also leave Necoclí for Capurganá every morning." },
  { k: "Arrival", title: "No road reaches us. That is the point.", text: "You step off the boat between jungle and sea. Nobody arrives here by accident." },
];

const DAY = [
  { img: "yoga-deck", time: "Early", title: "Wake to birds and surf", text: "Coffee, then the deck above the water. Stretch, read or do nothing at all." },
  { img: "season-reef", time: "Midday", title: "Into the sea", text: "Swim in the bay. Snorkeling over the reef in front of it when the water is calm." },
  { img: "season-coconuts", time: "Afternoon", title: "Into the jungle", text: "Walk to a hidden beach or a waterfall, or stay in the hammock and let the monkeys do the talking." },
  { img: "fruit", time: "Evening", title: "From the kitchen to the dark", text: "Nhung cooks with what grows here. Then night falls, with the sound of the sea and no traffic at all." },
];

const PLACE = [
  { img: "between", title: "Between jungle and sea", text: "Protected rainforest behind you, the Caribbean in front." },
  { img: "bungalows", title: "Off the grid", text: "Solar power, mountain spring water and eight bungalows." },
  { img: "season-turtles-duo", title: "Wild neighbours", text: "Turtles nest on the beach in season. Seasonal, never promised." },
];

const CHOICES = [
  { id: "Eco-Bungalow Room", img: ROOMS[0].img, name: ROOMS[0].name, who: ROOMS[0].who, text: ROOMS[0].text, max: 2 },
  { id: "Eco-Bungalow Suite", img: ROOMS[1].img, name: ROOMS[1].name, who: ROOMS[1].who, text: ROOMS[1].text, max: 4 },
  { id: "The whole bay", img: "bay-from-sea", name: "The whole bay", who: "All 8 bungalows · up to 24 guests", text: "Only your people: a family gathering, friends, or a retreat.", max: 24 },
];

const KNOW: { q: string; a: string; confirm?: boolean }[] = [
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

const nights = (from: string, to: string) => (from && to ? Math.round((Date.parse(to) - Date.parse(from)) / 86400000) : 0);

export default function StaysContent({ fonts }: { fonts: string }) {
  const way = useRef<HTMLElement>(null);
  const day = useRef<HTMLElement>(null);
  const wayStep = useStep(way, WAY.length);
  const dayStep = useStep(day, DAY.length);
  const [month, setMonth] = useState(0);
  const [stay, setStay] = useState({ room: CHOICES[1].id, from: "", to: "", adults: 2, children: 0 });
  const [sent, setSent] = useState(false);
  const [bar, setBar] = useState(false);

  // The booking button follows the guest once the opening is gone, and steps aside at the form.
  useEffect(() => {
    const update = () => {
      const book = document.getElementById("book")?.getBoundingClientRect();
      setBar(window.scrollY > window.innerHeight * 0.8 && !!book && book.top > window.innerHeight * 0.7);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const set = (patch: Partial<typeof stay>) => {
    setSent(false);
    setStay((v) => ({ ...v, ...patch }));
  };
  const choice = CHOICES.find((c) => c.id === stay.room) ?? CHOICES[0];
  const count = nights(stay.from, stay.to);
  const guests = stay.adults + stay.children;

  const pick = (room: string) => {
    set({ room });
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
  };

  // No backend in a draft: the request opens as an email to Brisa Bahía.
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [
      `Room: ${stay.room}`,
      `Check in: ${stay.from || "open"}`,
      `Check out: ${stay.to || "open"}`,
      `Adults: ${stay.adults}, children: ${stay.children}`,
      "",
      String(data.get("note") ?? ""),
      "",
      String(data.get("name") ?? ""),
    ].join("\n");
    window.location.href = `mailto:info@brisabahia.com?subject=${encodeURIComponent("Stay request, Brisa Bahía")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <div className={`${s.site} ${fonts}`}>
      {/* The site's cookie banner is not part of this draft. */}
      <style>{".cookie-banner{display:none!important}"}</style>

      {/* The call */}
      <section id="top" className={s.opening}>
        <HeroFilm />
        <div className={s.shade} />
        <header className={s.nav}>
          <a href="#top" className={s.brand} aria-label="Brisa Bahía">
            <Image src={`${IMG}/brisa-mark-gold.svg`} alt="" width={54} height={54} priority unoptimized />
          </a>
          <nav aria-label="Page">
            <a href="#way">Getting here</a>
            <a href="#day">A day here</a>
            <a href="#rooms">Rooms</a>
            <a href="#know">Before you book</a>
          </nav>
          <a href="#book" className={s.navCta}>Book your stay</a>
        </header>
        <div className={s.reveal}>
          <p className={s.script}>Between the jungle and the sea</p>
          <h1>Stay where no road goes.</h1>
          <p>A handful of bungalows in a secluded bay on Colombia&apos;s Caribbean coast, near Capurganá.</p>
          <div className={s.ctas}>
            <a href="#book" className={s.gold}>Check your dates</a>
            <a href="#call" className={s.ghost}>Begin the journey ↓</a>
          </div>
        </div>
      </section>

      <section id="call" className={s.call}>
        <p className={s.script}>Somewhere in the middle of nowhere</p>
        <h2>When did you last hear nothing but water and leaves?</h2>
        <p>No traffic, no crowds, no nightlife. Sea, rain, birds, monkeys, wind. This is how you get there.</p>
      </section>

      {/* The crossing */}
      <section id="way" ref={way} className={`${s.story} ${s.way}`}>
        <div className={s.stage}>
          {["", "between", "dock", "bay-from-sea"].map((img, i) =>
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

      {/* The arrival */}
      <section className={`${s.wrap} ${s.section}`}>
        <p className={s.kicker}>You have arrived</p>
        <h2>Jungle on one side. The Caribbean on the other.</h2>
        <div className={s.place}>
          {PLACE.map((p) => (
            <article key={p.title}>
              <div className={s.tall}>
                <Image src={`${IMG}/${p.img}.webp`} alt="" fill sizes="(max-width: 860px) 100vw, 33vw" />
              </div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* A day */}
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

      {/* The room */}
      <section id="rooms" className={`${s.wrap} ${s.section}`}>
        <p className={s.kicker}>Where you sleep</p>
        <h2>Choose your place by the sea.</h2>
        <div className={s.rooms}>
          {CHOICES.map((c) => (
            <article key={c.id}>
              <div className={s.roomImg}>
                <Image src={`${IMG}/${c.img}.webp`} alt={c.name} fill sizes="(max-width: 860px) 100vw, 33vw" />
                <span>Rate on request</span>
              </div>
              <div className={s.roomBody}>
                <small>{c.who}</small>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
                <button type="button" onClick={() => pick(c.id)}>Choose and pick dates</button>
              </div>
            </article>
          ))}
        </div>
        <ul className={s.chips}>
          {ROOM_FACTS.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </section>

      {/* Table */}
      <section className={s.kitchen}>
        <div className={`${s.wrap} ${s.split}`}>
          <div className={s.kitchenImg}>
            <Image src={`${IMG}/fruit.webp`} alt="Fruit from the bay" fill sizes="(max-width: 860px) 100vw, 50vw" />
          </div>
          <div>
            <p className={s.kicker}>Nhung&apos;s kitchen</p>
            <h2>Food that grows around you.</h2>
            <ul>
              {KITCHEN.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
            <p className={s.todo}>Which meals come with a night: to confirm</p>
          </div>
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

      {/* Your turn */}
      <section id="book" className={s.book}>
        <Image src={`${IMG}/season-rest.webp`} alt="" fill sizes="100vw" />
        <div className={s.shade} />
        <div className={`${s.wrap} ${s.split} ${s.top} ${s.bookGrid}`}>
          <div>
            <p className={s.script}>Your turn</p>
            <h2>Ask for your dates.</h2>
            <p>Pick your room and nights. Kary and Nhung answer you with availability, rate and the way in.</p>
            <ol>
              <li>You send the request</li>
              <li>We confirm dates and rate</li>
              <li>We plan your flights and boat together</li>
            </ol>
          </div>
          <form className={s.form} onSubmit={send}>
            <label className={s.full}>
              <span>Room</span>
              <select value={stay.room} onChange={(e) => set({ room: e.target.value })}>
                {CHOICES.map((c) => (
                  <option key={c.id}>{c.id}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Check in</span>
              <input type="date" value={stay.from} onChange={(e) => set({ from: e.target.value })} required />
            </label>
            <label>
              <span>Check out</span>
              <input type="date" value={stay.to} min={stay.from || undefined} onChange={(e) => set({ to: e.target.value })} required />
            </label>
            <label>
              <span>Adults</span>
              <input type="number" min={1} max={24} value={stay.adults} onChange={(e) => set({ adults: Number(e.target.value) })} />
            </label>
            <label>
              <span>Children</span>
              <input type="number" min={0} max={20} value={stay.children} onChange={(e) => set({ children: Number(e.target.value) })} />
            </label>
            <label className={s.full}>
              <span>Your name</span>
              <input type="text" name="name" required />
            </label>
            <label className={s.full}>
              <span>Anything we should know? Flights, wishes</span>
              <textarea name="note" rows={3} />
            </label>
            <p className={`${s.full} ${s.summary}`} aria-live="polite">
              {stay.room} · {count > 0 ? `${count} ${count === 1 ? "night" : "nights"}` : "pick your dates"} · {guests} {guests === 1 ? "guest" : "guests"}
              {guests > choice.max && <em>This room sleeps up to {choice.max}. Add a note, or choose a bigger one.</em>}
              {stay.from && stay.to && count <= 0 && <em>Check out must be after check in.</em>}
            </p>
            <button type="submit" className={`${s.full} ${s.gold}`} disabled={!!stay.from && !!stay.to && count <= 0}>
              {sent ? "Your email draft is open" : "Request your stay"}
            </button>
            <p className={`${s.full} ${s.small}`}>Draft: opens an email to Brisa Bahía. Nothing is booked or paid.</p>
          </form>
        </div>
      </section>

      <footer className={s.footer}>
        <Image src={`${IMG}/brisa-lockup-gold.svg`} alt="Brisa Bahía" width={200} height={108} unoptimized />
        <p>Bahía El Aguacate · Capurganá, Chocó, Colombia</p>
        <a href="mailto:info@brisabahia.com">info@brisabahia.com</a>
      </footer>

      <ForKary />

      <a href="#book" className={`${s.floating} ${bar ? s.on : ""}`} tabIndex={bar ? 0 : -1}>Check your dates</a>
    </div>
  );
}

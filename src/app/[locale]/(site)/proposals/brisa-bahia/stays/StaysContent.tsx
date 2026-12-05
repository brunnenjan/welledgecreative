import Image from "next/image";
import Header from "@/components/Header";
import s from "./stays.module.css";

/**
 * Second proposal for Brisa Bahía (December 2026): their model is changing away from retreats and
 * Kary asked for a site in the direction of a hotel template with a request bar. Photos and facts come
 * from the first proposal (Brisa Bahía's own material, November 2026); anything the new model may
 * change is marked "to confirm". The request bar is a picture of the idea and sends nothing.
 */
const IMG = "/proposals/brisa-bahia";

const ROOMS = [
  { img: "suite", name: "Ocean view suites", text: "High timber ceilings, a fan over every bed, the breeze coming through." },
  { img: "bungalows", name: "Private rooms", text: "Thatched bungalows in the garden, a few steps from the sea." },
];

const DAYS = [
  { img: "yoga-deck", name: "Mornings on the deck" },
  { img: "season-reef", name: "Into the water" },
  { img: "veranda", name: "Slow afternoons" },
  { img: "fruit", name: "From the kitchen" },
];

const BOOKING = [
  { name: "A request form", tag: "Like the template", text: "Guests pick room and dates and send a request. You answer and confirm. No extra system and no monthly fee for one." },
  { name: "Your booking system", tag: "If you have one", text: "If you already use a system, I connect it to the new site, as far as it allows. Tell me its name and I will check." },
  { name: "Live online booking", tag: "If you want it", text: "Guests see free dates and pay online through a booking system. Its provider charges its own fees." },
];

const PLAN = [
  { time: "Week 1", name: "Shape", text: "We agree on rooms, rates, texts and photos. You see the design." },
  { time: "Week 2", name: "Build", text: "I build the pages. You try them on your phone and tell me what to change." },
  { time: "Week 3", name: "Launch", text: "Request form, old links redirected, domain switched." },
];

const NEED = [
  "What the new model is: rooms by the night, whole property, or both",
  "Room list with sleeping places, and rates if they should show",
  "Whether you use a booking system today, and which one",
  "New photos after the changes, if you have them",
  "The date you want to be live",
];

export default function StaysContent() {
  return (
    <>
      <Header className={s.header} />
      <main className={s.page}>
        <section className={`${s.wrap} ${s.intro}`}>
          <p className={s.eyebrow}>For Kary and your partner</p>
          <h1>A site for stays at Brisa Bahía.</h1>
          <p>
            Hi Kary, you showed me a template you like. Here is how that direction could look with your bay and
            your pictures, how booking can work, and how long it takes. It is a first draft to talk over.
          </p>
        </section>

        {/* The homepage draft */}
        <div className={s.mock} aria-label="Homepage draft">
          <section className={s.hero}>
            <Image src={`${IMG}/beach-aerial.webp`} alt="The bay of Brisa Bahía from above" fill priority sizes="100vw" />
            <div className={s.shade} />
            <div className={`${s.wrap} ${s.heroText}`}>
              <p>Welcome to Brisa Bahía</p>
              <h2>
                Stay where
                <br />
                no road goes.
              </h2>
              <p>A private bay on Colombia&apos;s Caribbean coast, between rainforest and sea.</p>
              <div className={s.bar} aria-label="Request bar, a picture only">
                {[
                  ["Name", "Your name"],
                  ["Email", "Your email"],
                  ["Room", "Suite or private room"],
                  ["Check in", "Date"],
                  ["Check out", "Date"],
                  ["Guests", "2"],
                ].map(([label, value]) => (
                  <span key={label}>
                    <small>{label}</small>
                    {value}
                  </span>
                ))}
                <b>Request</b>
              </div>
            </div>
          </section>

          <section className={s.section}>
            <div className={s.wrap}>
              <p className={s.eyebrow}>Rooms</p>
              <h2>Four suites, four private rooms, all facing the sea.</h2>
              <p className={s.note}>From what you sent me in August. We check it on Monday.</p>
              <div className={s.rooms}>
                {ROOMS.map((r) => (
                  <article key={r.name}>
                    <div className={s.photo}>
                      <Image src={`${IMG}/${r.img}.webp`} alt={r.name} fill sizes="(max-width: 800px) 100vw, 540px" />
                    </div>
                    <h3>{r.name}</h3>
                    <p>{r.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className={`${s.section} ${s.green}`}>
            <div className={s.wrap}>
              <p className={s.eyebrow}>Days here</p>
              <h2>Beyond your room.</h2>
              <div className={s.days}>
                {DAYS.map((d) => (
                  <figure key={d.name}>
                    <div className={s.tall}>
                      <Image src={`${IMG}/${d.img}.webp`} alt={d.name} fill sizes="(max-width: 800px) 50vw, 270px" />
                    </div>
                    <figcaption>{d.name}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          <section className={s.section}>
            <div className={`${s.wrap} ${s.split}`}>
              <div>
                <p className={s.eyebrow}>Getting here</p>
                <h2>Plane, then boat.</h2>
                <p>Fly to Medellín, take the short flight to the coast, and arrive in the bay by water.</p>
              </div>
              <div className={s.photo}>
                <Image src={`${IMG}/dock.webp`} alt="Boats at the dock on the coast" fill sizes="(max-width: 800px) 100vw, 540px" />
              </div>
            </div>
          </section>
        </div>

        {/* The proposal */}
        <section className={`${s.section} ${s.white}`}>
          <div className={s.wrap}>
            <p className={s.eyebrow}>Booking</p>
            <h2>Three ways to take bookings.</h2>
            <div className={s.three}>
              {BOOKING.map((b) => (
                <article key={b.name}>
                  <small>{b.tag}</small>
                  <h3>{b.name}</h3>
                  <p>{b.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}>
            <p className={s.eyebrow}>Timing</p>
            <h2>About two to three weeks with a request form.</h2>
            <p className={s.note}>
              With live online booking, plan about three to five weeks, depending on the system. Both are estimates
              and start once I have your room details and photos.
            </p>
            <div className={s.three}>
              {PLAN.map((p) => (
                <article key={p.name}>
                  <small>{p.time}</small>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${s.section} ${s.white}`}>
          <div className={`${s.wrap} ${s.split} ${s.top}`}>
            <div>
              <p className={s.eyebrow}>Monday</p>
              <h2>What I would like to know.</h2>
              <ul className={s.list}>
                {NEED.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className={s.eyebrow}>Price</p>
              <h2>Fixed, in writing, after our call.</h2>
              <p>Paid in two parts: half at the start, half at launch.</p>
              <p className={s.extra}>
                Optional: my partners can film the bay and the rooms, with drone.{" "}
                <a href="/en/film">Film and website</a>
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

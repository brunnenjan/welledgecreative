import s from "./stays.module.css";

/** The proposal itself, below the page draft: what changes, timing, booking, open questions. */
const AURELIA = "https://aurelia-template.framer.website/";

// The new direction as I understand it from Kary's mail and the template; to be confirmed on Monday.
const SHIFT = [
  ["Who books", "Facilitators with a group", "Couples, families, friends and travellers"],
  ["What they book", "The whole property for a retreat", "A room or suite for their dates, or the whole bay"],
  ["How they book", "An inquiry, then calls", "Dates and room in a request, or online booking"],
  ["Retreats", "The main offer", "One page of their own, if you want to keep them"],
];

const BOOKING = [
  { name: "A request form", tag: "Like the template's bar", text: "Guests pick room and dates and send a request. You answer and confirm. No extra system and no monthly fee for one." },
  { name: "Your booking system", tag: "If you have one", text: "If you already use a system, I connect it to the new site, as far as it allows. Tell me its name and I will check." },
  { name: "Live online booking", tag: "If you want it", text: "Guests see free dates and pay online through a booking system. Its provider charges its own fees." },
];

const PLAN = [
  { time: "Week 1", name: "Shape", text: "We agree on rooms, rates, texts and photos. You see the design." },
  { time: "Week 2", name: "Build", text: "I build the pages. You try them on your phone and tell me what to change." },
  { time: "Week 3", name: "Launch", text: "Request form, old links redirected, domain switched." },
];

const NEED = [
  "Is it rooms by the night, the whole property, or both? Do retreats stay?",
  "Rates, minimum stay, deposit and cancellation",
  "What a night includes: meals, pickup, a hotel night in Medellín",
  "Check-in and check-out times",
  "Whether you use a booking system today, and which one",
  "New photos after the changes, and the date you want to be live",
];

export default function ForKary() {
  return (
    <section id="kary" className={s.kary}>
      <div className={s.wrap}>
        <p className={s.kicker}>For Kary and your partner</p>
        <h2>From retreats to stays.</h2>
        <p className={s.text}>
          Everything above is a draft of your new page. You sent me the{" "}
          <a href={AURELIA} target="_blank" rel="noopener noreferrer" className={s.inline}>Aurelia template</a>; I read it
          as a new direction and built it as a journey that ends in a booking. Please correct me where I got it wrong.
        </p>

        <div className={s.shift}>
          <div>
            <small>What changes</small>
            <small>Until now</small>
            <small>With stays</small>
          </div>
          {SHIFT.map(([what, before, after]) => (
            <div key={what}>
              <strong>{what}</strong>
              <span>{before}</span>
              <span>{after}</span>
            </div>
          ))}
        </div>

        <h3>How long for a site like the template?</h3>
        <p className={s.text}>
          About two to three weeks with a request form, once I have your room details and photos. With live online
          booking, about three to five weeks, depending on the system. A first version in Claude Code goes quickly; the
          time is in content, your changes, testing and launch. I build it with our own design and your material and do
          not copy the template&apos;s files or pictures.
        </p>
        <div className={s.three}>
          {PLAN.map((p) => (
            <article key={p.name}>
              <small>{p.time}</small>
              <h4>{p.name}</h4>
              <p>{p.text}</p>
            </article>
          ))}
        </div>

        <h3>And your booking system?</h3>
        <div className={s.three}>
          {BOOKING.map((b) => (
            <article key={b.name}>
              <small>{b.tag}</small>
              <h4>{b.name}</h4>
              <p>{b.text}</p>
            </article>
          ))}
        </div>

        <div className={s.monday}>
          <div>
            <h3>What I would like to know on Monday</h3>
            <ul>
              {NEED.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Price: fixed, in writing, after our call</h3>
            <p>Paid in two parts: half at the start, half at launch.</p>
            <p>
              Optional: my partners can film the bay and the rooms, with drone.{" "}
              <a href="/en/film" className={s.inline}>Film and website</a>
            </p>
          </div>
        </div>
        <p className={s.credit}>First draft by Well Edge Creative · not a finished design</p>
      </div>
    </section>
  );
}

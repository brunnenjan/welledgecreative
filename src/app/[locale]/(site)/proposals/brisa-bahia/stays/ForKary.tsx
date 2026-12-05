import s from "./stays.module.css";

/** The proposal itself, below the page draft: what changes, timing, booking, open questions. */
const AURELIA = "https://aurelia-template.framer.website/";

// The new direction as I understand it from Kary's mail and the template; to be confirmed on Monday.
const SHIFT = [
  ["Who books", "Facilitators with a group", "Couples, families, friends and travellers"],
  ["What they book", "The whole property for a retreat", "A room or suite for their dates, or the whole bay"],
  ["How they book", "An inquiry, then calls", "Dates on the page, booking in your system"],
  ["Retreats", "The main offer", "One page of their own, if you want to keep them"],
];

const BOOKING = [
  { name: "Hand over the dates", tag: "Simplest", text: "Guests pick room and dates here and continue in your booking system. Dates travel with them, if your system allows it." },
  { name: "Your booking window in the page", tag: "If it offers one", text: "Many systems give a booking window that sits inside the site, so guests never feel they left." },
  { name: "Rates and free rooms in the cards", tag: "If it can share them", text: "Prices and availability appear next to each room. This depends on what your system can share." },
];

const PLAN = [
  { time: "Week 1", name: "Shape", text: "We agree on rooms, rates, texts and photos, and I look into your booking system." },
  { time: "Week 2", name: "Build", text: "I build the pages. You try them on your phone and tell me what to change." },
  { time: "Week 3", name: "Connect and launch", text: "Booking system connected and tested, old links redirected, domain switched." },
];

const ORDER = [
  ["Dates on the first picture", "A guest who knows when can start at once."],
  ["Rooms right after", "What can be booked comes before the story."],
  ["Experience and one day", "Why this bay and not another."],
  ["Voices and seasons", "Proof, and help with choosing the month."],
  ["The way in, further down", "Remote is a promise first, then a plan."],
  ["Answers, then dates again", "No open question left before the last step."],
];

const NEED = [
  "Which booking system do you use? Please send me the link and a contact or login for the setup",
  "Is it rooms by the night, the whole property, or both? Do retreats stay?",
  "Rates, minimum stay, deposit and cancellation",
  "What a night includes: meals, pickup, a hotel night in Medellín",
  "Check-in and check-out times",
  "Please check that I assigned the photos to the right room type, and that I may use all of them",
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

        <h3>Why the page is in this order</h3>
        <ol className={s.order}>
          {ORDER.map(([what, why]) => (
            <li key={what}>
              <strong>{what}</strong>
              {why}
            </li>
          ))}
        </ol>

        <h3>Your booking system stays</h3>
        <p className={s.text}>
          You already have one, so the new site does not replace it. How closely the two can work together depends on
          the system:
        </p>
        <div className={s.three}>
          {BOOKING.map((b) => (
            <article key={b.name}>
              <small>{b.tag}</small>
              <h4>{b.name}</h4>
              <p>{b.text}</p>
            </article>
          ))}
        </div>

        <h3>How long?</h3>
        <p className={s.text}>
          About two to three weeks when the dates are handed over to your system, once I have your room details and
          photos. With a booking window or rates inside the page, about three to five weeks. Both are estimates until I
          have seen the system.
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

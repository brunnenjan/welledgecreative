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

const AURELIA = "https://aurelia-template.framer.website/";

const NAV = ["Home", "Rooms", "Experiences", "Gallery", "Contact"];

// Room facts from the first proposal (Kary's answers, August 2026); rates stay out until Kary decides.
const ROOMS = [
  { img: "veranda", name: "Eco-Bungalow Rooms", facts: ["4 rooms", "Up to 2 guests"], text: "Raised on stilts to catch the breeze, each with its own balcony, hammock and ocean view." },
  { img: "suite", name: "Eco-Bungalow Suites", facts: ["4 suites", "Up to 4 guests"], text: "Two beds under a tall open-beam ceiling, with a veranda onto the garden and the sea." },
  { img: "bay-from-sea", name: "The whole bay", facts: ["All 8", "Up to 24 guests"], text: "Every bungalow for one group: families, friends, or a retreat if you keep that." },
];

const BEYOND = [
  { name: "From the kitchen", text: "Nhung's kitchen, fruit from the property, herbal teas and Colombian coffee." },
  { name: "Body and rest", text: "Yoga shala and deck, spa area, cold plunge and pool." },
  { name: "Out into the bay", text: "Jungle walks and natural pools. Snorkeling, diving or surfing as extras." },
];

const GALLERY = [
  { img: "yoga-deck", alt: "The yoga deck" },
  { img: "season-reef", alt: "The reef" },
  { img: "shala", alt: "The shala by the sea" },
  { img: "fruit", alt: "Fruit from the property" },
  { img: "season-rest", alt: "Palms by the sea" },
  { img: "dock", alt: "Boats at the dock" },
];

// The new direction as I understand it from Kary's mail and the template; to be confirmed on Monday.
const SHIFT = [
  ["Who books", "Facilitators with a group", "Couples, families, friends and travellers"],
  ["What they book", "The whole property for a retreat", "A room or suite for their dates, or the whole bay"],
  ["How they book", "An inquiry, then calls", "Dates and room in the request bar, or online booking"],
  ["What the homepage sells", "Hosting a retreat", "Staying in the bay"],
  ["Retreats", "The main offer", "One page of their own, if you want to keep them"],
];

const FAQ = [
  { q: "Can I book just one room?", a: "That is the idea: by the night. Minimum stay to confirm with you." },
  { q: "Are meals included?", a: "To confirm with you for stays." },
  { q: "How do I get here?", a: "Fly into Medellín, then about an hour to Acandí or Capurganá, and a short boat ride into the bay." },
  { q: "Is there air conditioning and hot water?", a: "No. Tall ceilings, a fan over every bed and the breeze from the sea." },
  { q: "Should I bring cash?", a: "Yes. There are no ATMs in the area." },
  { q: "When are check-in and check-out?", a: "To confirm with you." },
];

const MATCH = [
  ["Large picture with a booking request bar", "Your bay from above, with name, email, room, dates, adults and children"],
  ["Featured rooms with size, beds, guests and price", "Your suites and rooms. Sizes, beds and rates as you give them to me"],
  ["Services page", "Experiences: kitchen, wellness, days in the bay"],
  ["Gallery", "Your photos, new ones after the changes"],
  ["Guest reviews", "Only real ones from your guests, with their permission"],
  ["Questions before the stay", "Getting here, weather, cash, check-in"],
  ["Contact page", "Your contact details and the request form"],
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
  "Minimum stay, meals and what a night includes",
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
          <h1>From retreats to stays.</h1>
          <p>
            Hi Kary, you sent me the <a href={AURELIA} target="_blank" rel="noopener noreferrer">Aurelia template</a>.
            I read it as a new direction: guests book a stay in the bay, not only a retreat. Here is what that
            changes, a homepage built that way with your rooms and pictures, and timing and booking. Please correct
            me where I got it wrong.
          </p>
        </section>

        <section className={`${s.wrap} ${s.shift}`}>
          <div className={s.match}>
            <div>
              <small>What changes</small>
              <small>Until now</small>
              <small>With stays</small>
            </div>
            {SHIFT.map(([what, before, after]) => (
              <div key={what}>
                <span>{what}</span>
                <span>{before}</span>
                <span>{after}</span>
              </div>
            ))}
          </div>
        </section>

        {/* The homepage draft: the order of the template's homepage, in Brisa Bahía's own look */}
        <div className={s.mock} aria-label="Homepage draft">
          <section className={s.hero}>
            <Image src={`${IMG}/beach-aerial.webp`} alt="The bay of Brisa Bahía from above" fill priority sizes="100vw" />
            <div className={s.shade} />
            <div className={`${s.wrap} ${s.nav}`} aria-hidden="true">
              <strong>Brisa Bahía</strong>
              <span>
                {NAV.map((n) => (
                  <i key={n}>{n}</i>
                ))}
              </span>
              <em>Capurganá, Colombia</em>
            </div>
            <div className={`${s.wrap} ${s.heroText}`}>
              <p>Welcome to Brisa Bahía</p>
              <h2>
                Stay where
                <br />
                no road goes.
              </h2>
              <p>Rooms and suites in a private bay on Colombia&apos;s Caribbean coast, between rainforest and sea.</p>
              <span className={s.ghost}>Discover rooms</span>
              <div className={s.bar} aria-label="Request bar, a picture only">
                {[
                  ["Name", "Your name"],
                  ["Email", "Your email"],
                  ["Room type", "Select a room"],
                  ["Check in", "Date"],
                  ["Check out", "Date"],
                  ["Adults", "2"],
                  ["Children", "0"],
                ].map(([label, value]) => (
                  <span key={label}>
                    <small>{label}</small>
                    {value}
                  </span>
                ))}
                <b>Request booking</b>
              </div>
            </div>
          </section>

          <section className={`${s.section} ${s.green} ${s.center}`}>
            <div className={s.wrap}>
              <p className={s.eyebrow}>Brisa Bahía, Caribbean Colombia</p>
              <h2>More than a place to sleep.</h2>
              <p className={s.lead}>
                Eight bungalows between rainforest and sea, on solar power and mountain spring water. There is no
                road in. You arrive by boat.
              </p>
              <span className={s.link}>Book your stay →</span>
            </div>
          </section>

          <section className={s.section}>
            <div className={s.wrap}>
              <p className={s.eyebrow}>Suites and rooms</p>
              <h2>Featured rooms.</h2>
              <p className={s.note}>From what you sent me in August. We check it on Monday.</p>
              <div className={s.cards}>
                {ROOMS.map((r) => (
                  <article key={r.name}>
                    <div className={s.photo}>
                      <Image src={`${IMG}/${r.img}.webp`} alt={r.name} fill sizes="(max-width: 900px) 100vw, 360px" />
                      <span>Rate on request</span>
                    </div>
                    <div>
                      <h3>{r.name}</h3>
                      <ul>
                        {r.facts.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                      <p>{r.text}</p>
                      <span className={s.link}>Explore room →</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className={`${s.section} ${s.green}`}>
            <div className={`${s.wrap} ${s.split} ${s.top}`}>
              <div>
                <p className={s.eyebrow}>The Brisa experience</p>
                <h2>Beyond your stay.</h2>
                <p>Food, rest and days out in the bay, each with its own page section.</p>
                <div className={`${s.photo} ${s.beyondPhoto}`}>
                  <Image src={`${IMG}/yoga-deck.webp`} alt="The yoga deck" fill sizes="(max-width: 900px) 100vw, 540px" />
                </div>
              </div>
              <div className={s.boxes}>
                {BEYOND.map((b) => (
                  <article key={b.name}>
                    <h3>{b.name}</h3>
                    <p>{b.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className={s.section}>
            <div className={s.wrap}>
              <p className={s.eyebrow}>Highlights</p>
              <h2>A glimpse of the bay.</h2>
              <div className={s.gallery}>
                {GALLERY.map((g) => (
                  <div key={g.img}>
                    <Image src={`${IMG}/${g.img}.webp`} alt={g.alt} fill sizes="(max-width: 900px) 50vw, 360px" />
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className={`${s.section} ${s.white}`}>
            <div className={`${s.wrap} ${s.split} ${s.top}`}>
              <div>
                <p className={s.eyebrow}>Questions</p>
                <h2>Before your stay.</h2>
              </div>
              <div className={s.faq}>
                {FAQ.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <div className={s.foot}>
            <div className={s.wrap}>
              <strong>Brisa Bahía</strong>
              <span>{NAV.join(" · ")}</span>
            </div>
          </div>
        </div>

        <section className={s.section}>
          <div className={s.wrap}>
            <p className={s.eyebrow}>Your question</p>
            <h2>How long for a site like this template?</h2>
            <p className={s.note}>
              About two to three weeks with a request form, once I have your room details and photos. A first version
              in Claude Code goes quickly. The time is in content, your changes, testing and launch. I build it with
              our own design and your material and do not copy the template&apos;s files or pictures.
            </p>
            <div className={s.match}>
              <div>
                <small>In Aurelia</small>
                <small>In your site</small>
              </div>
              {MATCH.map(([theirs, yours]) => (
                <div key={theirs}>
                  <span>{theirs}</span>
                  <span>{yours}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The proposal */}
        <section className={`${s.section} ${s.white}`}>
          <div className={s.wrap}>
            <p className={s.eyebrow}>Booking</p>
            <h2>And your booking system?</h2>
            <p className={s.note}>Three ways to take bookings, depending on what you have today.</p>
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
            <h2>Three steps to launch.</h2>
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

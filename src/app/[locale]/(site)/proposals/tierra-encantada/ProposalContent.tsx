/* eslint-disable @next/next/no-img-element -- photos are pre-sized WebP files with their own srcSet, so they stay sharp. */
import Link from "next/link";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import Header from "@/components/Header";
import ProposalMotion from "../ProposalMotion";
import styles from "./tierra.module.css";

// Tierra Encantada's own typefaces, so the page sits close to their atmosphere.
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--te-serif" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--te-sans" });

const CONTACT_URL = "/en/contact?type=discovery-call";
const MAIL = "jan@welledgecreative.com";

/** Photography from tierraencantadacr.com; permission to use it is still to be confirmed. */
function Photo({ name, alt, sizes, ratio = 1.5, className, priority }: { name: string; alt: string; sizes: string; ratio?: number; className?: string; priority?: boolean }) {
  const base = `/proposals/tierra-encantada/${name}`;
  return (
    <img
      className={className}
      src={`${base}-1400.webp`}
      srcSet={`${base}-800.webp 800w, ${base}-1400.webp 1400w, ${base}-2400.webp 2400w`}
      sizes={sizes}
      alt={alt}
      width={2400}
      height={Math.round(2400 / ratio)}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
    />
  );
}

/** Full-screen background: upright screens get an upright photo, so nothing is blown up and blurry. */
function Backdrop({ wide, tall, alt, priority }: { wide: string; tall: string; alt: string; priority?: boolean }) {
  const base = `/proposals/tierra-encantada/${tall}`;
  return (
    <picture>
      <source media="(max-aspect-ratio: 3/4)" srcSet={`${base}-1170.webp 1170w, ${base}-1600.webp 1600w`} sizes="67vh" />
      <Photo name={wide} alt={alt} priority={priority} sizes="(max-aspect-ratio: 3/2) 150vh, 100vw" className={styles.cover} />
    </picture>
  );
}

// Four people, four questions: the reason one website has to do several jobs.
const GUESTS = [
  { photo: "immersion", who: "The immersion guest", ask: "“Is this right for what I'm going through?”", offer: "Nervous System Reset, Deep Healing, Return To Self", alt: "A one-to-one session in a treatment room looking out onto banana leaves" },
  { photo: "shala-yoga", who: "The retreat host", ask: "“Does my group fit, when, and what's included?”", offer: "Group retreats and hosting", alt: "A group practising yoga on the wooden floor of the open-air shala" },
  { photo: "terrace", who: "The traveler", ask: "“Which casita is mine, and is it free?”", offer: "The casitas", alt: "Two rocking chairs on a wooden terrace facing the hills at sunset" },
  { photo: "spa-courtyard", who: "The day guest", ask: "“What can I book, and how?”", offer: "Vie Harmony wellness sanctuary", alt: "The wellness sanctuary courtyard with a small plunge pool among plants" },
];

const IDEAS = [
  {
    number: "01",
    kicker: "Website Experience & Conversion",
    title: "Make saying yes easy.",
    scene: "A visitor answers two questions and lands on the immersion that fits, with the next step right there.",
    points: [
      "A clear route for each kind of guest",
      "Simpler navigation, calls to action and inquiries",
      "A mobile experience as calm as the place",
      "Fewer steps between interest and booking",
    ],
    benefit: "More of the interest you already have can turn into inquiries and bookings.",
    photo: "casitas",
    ratio: 4 / 3,
    alt: "Thatched casitas among the trees, seen from above",
    tone: styles.toneSand,
  },
  {
    number: "02",
    kicker: "Retreat Growth & Digital Visibility",
    title: "Fill your shala.",
    scene: "A yoga teacher opens your venue guide, sees shala, rooms and open weeks, and writes with dates and group size.",
    points: [
      "A hosting page that answers facilitators’ questions",
      "A venue guide and brochure they can pass on",
      "Retreat pages that do each retreat justice",
      "SEO and content for the right searches",
    ],
    benefit: "A better chance for the right hosts and guests to find you, and to arrive well informed.",
    photo: "shala",
    ratio: 1.5,
    alt: "The empty shala with sunlight on the floor and a view across the valley",
    tone: styles.toneForest,
  },
  {
    number: "03",
    kicker: "Digital Systems & Guest Experience",
    title: "Get your hours back.",
    scene: "Someone books. Welcome, questionnaire and arrival details go out by themselves, and you step in where it matters.",
    points: [
      "Inquiry forms that ask the right things once",
      "Immersion questionnaires in one smooth flow",
      "Timely follow-ups and guest messages",
      "Building on what you use, such as Retreat Guru",
    ],
    benefit: "Less repetitive admin, and more time for the people in front of you.",
    photo: "harvest",
    ratio: 1.5,
    alt: "Two pairs of hands working with freshly pulled roots in the garden",
    tone: styles.toneClay,
  },
];

const DETOX = [
  "Digital strategy and website design",
  "Trilingual structure: English, Vietnamese, German",
  "Retreat presentation and customer journey",
  "Booking experience",
];

const MODELS = [
  { title: "Focused Projects", text: "One improvement, with a defined scope, deliverables and timeline." },
  { title: "Strategic Development", text: "Experience, visibility and systems, phase by phase." },
  { title: "Ongoing Partnership", text: "Long-term design, development and optimization, as flexible as you need." },
];

export default function ProposalContent() {
  return (
    <>
      <Header className={styles.header} />
      <main className={`${styles.page} ${serif.variable} ${sans.variable}`}>
        {/* 01 Hero */}
        <section className={styles.hero}>
          <Backdrop priority wide="sunset-valley" tall="shala-tall" alt="Tierra Encantada: the jungle landscape and open-air architecture of the sanctuary" />
          <div className={`${styles.wrap} ${styles.heroText}`}>
            <p className={styles.eyebrow}>For Dan &amp; Anne · A digital collaboration proposal</p>
            <h1>More of the right guests. More retreats. Less admin.</h1>
            <p className={styles.lead}>
              I&apos;m Jan. I design brands and websites and build the systems behind them. Here are three ideas to help Tierra Encantada grow, without losing what makes it yours.
            </p>
            <p className={styles.signature}>Tierra Encantada × Well Edge Creative</p>
          </div>
        </section>

        {/* 02 At a glance */}
        <nav className={styles.glance} aria-label="The three ideas">
          <ul className={styles.wrap}>
            {IDEAS.map((i) => (
              <li key={i.number}>
                <a href={`#idea-${i.number}`}>
                  <span>{i.number}</span>
                  <strong>{i.title}</strong>
                  {i.kicker}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* 03 Four guests */}
        <section className={`${styles.wrap} ${styles.section}`}>
          <div className={`${styles.simpleHead} ${styles.rise}`}>
            <h2>One sanctuary. Four very different guests.</h2>
            <p>
              Personal wellness, regenerative living, retreats and the nature of Nosara: you offer more than a retreat
              destination. Each guest arrives with a different question, and each deserves a quick, clear answer.
            </p>
          </div>
          <ul className={styles.offerings}>
            {GUESTS.map((g) => (
              <li key={g.who} className={styles.rise}>
                <Photo name={g.photo} alt={g.alt} sizes="(max-width: 760px) 100vw, 580px" />
                <p className={styles.who}>{g.who}</p>
                <h3>{g.ask}</h3>
                <p>{g.offer}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 04 Three ideas */}
        <section className={styles.sand} aria-labelledby="ideas">
          <div className={`${styles.wrap} ${styles.section}`}>
            <div className={`${styles.simpleHead} ${styles.rise}`}>
              <h2 id="ideas">Here is what I would explore with you.</h2>
              <p>Ideas from the outside. You know what happens inside, so we pick what truly helps.</p>
            </div>
            <div className={styles.opportunities}>
              {IDEAS.map((o) => (
                <article key={o.number} id={`idea-${o.number}`} className={`${styles.opportunity} ${o.tone}`}>
                  <Photo name={o.photo} ratio={o.ratio} alt={o.alt} sizes="(max-width: 980px) 100vw, 560px" />
                  <div className={styles.opportunityBody}>
                    <span className={styles.number}>{o.number}</span>
                    <p className={styles.kicker}>{o.kicker}</p>
                    <h3>{o.title}</h3>
                    <p className={styles.scene}>
                      <strong>Picture this</strong>
                      {o.scene}
                    </p>
                    <ul>
                      {o.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                    <p className={styles.benefit}>
                      <strong>What you gain</strong>
                      {o.benefit}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 05 Who I am, and the retreat work */}
        <section className={`${styles.wrap} ${styles.section}`}>
          <div className={`${styles.intro} ${styles.rise}`}>
            <h2>One partner for design, technology and strategy.</h2>
            <div>
              <p>
                I&apos;m Jan, founder of Well Edge Creative, an independent digital studio. I don&apos;t just make websites look
                good: I help businesses explain their value, improve the customer journey and build the systems behind it.
              </p>
              <p>
                More than seven years in digital design and development, a bachelor&apos;s degree in Online Media, and work with
                wellness and retreat businesses.
              </p>
              <p className={styles.skills}>
                Strategy · Brand and graphic design · Websites · UX and conversion · SEO · Booking and CRM integrations ·
                Workflows and automation
              </p>
            </div>
          </div>
          <div className={styles.experience}>
            <div className={styles.rise}>
              <h3>I know retreat businesses: Vietnam Detox.</h3>
              <p>
                For this guided fasting retreat operator I was responsible for strategy, brand, design and coordination. Their
                own developer handled the technical build.
              </p>
              <ul className={styles.rules}>
                {DETOX.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <Link href="/en/case-studies/vietnam-detox" className={styles.textLink}>
                Read the case study
              </Link>
            </div>
            <figure className={styles.rise}>
              <img src="/proposals/tierra-encantada/vietnam-detox.webp" alt="The Vietnam Detox website on laptop, tablet and phone" width={1536} height={1024} loading="lazy" />
            </figure>
          </div>
        </section>

        {/* 06 Working together */}
        <section className={styles.sand}>
          <div className={`${styles.wrap} ${styles.section}`}>
            <div className={`${styles.simpleHead} ${styles.rise}`}>
              <h2>Start small, or go further.</h2>
              <p>No big relaunch required. We begin where the difference would be greatest.</p>
            </div>
            <ul className={styles.models}>
              {MODELS.map((m) => (
                <li key={m.title} className={styles.rise}>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 07 Close */}
        <section className={styles.close}>
          <Backdrop wide="sunset-ocean" tall="deck-tall" alt="" />
          <div className={`${styles.wrap} ${styles.closeText}`}>
            <h2>Which of the three would help you most?</h2>
            <p>
              Give me 30 minutes. Tell me what you are working on and where you want Tierra Encantada to go, and I&apos;ll tell
              you honestly what I would do first. No obligation.
            </p>
            <div className={styles.sign}>
              <img src="/assets/profile/profile-jan-2026-v3.webp" alt="Jan Brunnenkant" width={1254} height={1254} loading="lazy" />
              <p>
                <span>Jan Brunnenkant</span>
                Founder — Well Edge Creative
              </p>
            </div>
            <div className={styles.actions}>
              <Link href={CONTACT_URL} className={styles.primary}>
                Let&apos;s Talk
              </Link>
              <Link href="/en" className={styles.secondary}>
                Explore Well Edge Creative
              </Link>
            </div>
            <a className={styles.mail} href={`mailto:${MAIL}?subject=${encodeURIComponent("Tierra Encantada × Well Edge Creative")}`}>
              {MAIL}
            </a>
          </div>
        </section>
        <p className={styles.credit}>
          Private proposal. Tierra Encantada photography from tierraencantadacr.com, shown pending your permission.
        </p>
      </main>
      <ProposalMotion selector={`.${styles.rise}, .${styles.opportunities}`} />
    </>
  );
}

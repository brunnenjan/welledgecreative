/* eslint-disable @next/next/no-img-element -- photos and screenshots are pre-sized WebP files with their own srcSet. */
import Link from "next/link";
import { Marcellus, Instrument_Sans } from "next/font/google";
import Header from "@/components/Header";
import ProposalMotion from "../ProposalMotion";
import styles from "./yara.module.css";

// Marcellus is the serif on yarawellness.com, so the page sits close to their own look.
const serif = Marcellus({ subsets: ["latin"], weight: "400", variable: "--yw-serif" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--yw-sans" });

const CONTACT_URL = "/en/contact?type=discovery-call";
const MAIL = "jan@welledgecreative.com";
const IMG = "/proposals/yara-wellness";

/**
 * Prices are Jan's decision. Leave a value null and the page shows no price for that package;
 * fill in a text such as "€ 1,200" and it appears under the package.
 */
const PRICES: Record<"tuneup" | "test" | "partner" | "reviews" | "followup", string | null> = {
  tuneup: null,
  test: null,
  partner: null,
  reviews: null,
  followup: null,
};

/** Photography, video stills and screenshots from yarawellness.com (checked 14 December 2026). */
function Img({ name, widths, alt, sizes, w, h, className, priority }: { name: string; widths: number[]; alt: string; sizes: string; w: number; h: number; className?: string; priority?: boolean }) {
  const largest = widths[widths.length - 1];
  return (
    <img
      className={className}
      src={`${IMG}/${name}-${widths[0]}.webp`}
      srcSet={widths.map((x) => `${IMG}/${name}-${x}.webp ${x}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      width={largest}
      height={Math.round((largest * h) / w)}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
    />
  );
}

/** Full-screen background: upright screens get an upright still. */
function Backdrop({ wide, tall, alt, priority }: { wide: string; tall: string; alt: string; priority?: boolean }) {
  return (
    <picture>
      <source media="(max-aspect-ratio: 3/4)" srcSet={`${IMG}/${tall}-1170.webp 1170w, ${IMG}/${tall}-1600.webp 1600w`} sizes="67vh" />
      <Img name={wide} widths={[1400, 2400]} w={16} h={10} alt={alt} priority={priority} sizes="(max-aspect-ratio: 3/2) 160vh, 100vw" className={styles.cover} />
    </picture>
  );
}

const GLANCE = [
  { number: "01", href: "#ideas", title: "Three website ideas", text: "With examples from your pages" },
  { number: "02", href: "#german", title: "A new market in Europe", text: "Germany, Austria, Switzerland" },
  { number: "03", href: "#packages", title: "Three packages", text: "Start with one" },
];

// The German-language specialists whose Bali pages I opened on 14 December 2026.
const OPERATORS = [
  { name: "Fit Reisen", place: "Frankfurt", url: "https://www.fitreisen.de/ayurveda/indonesien/" },
  { name: "aytour", place: "a Fit Reisen brand", url: "https://www.aytour.de/reiseziele/ayurveda-bali/" },
  { name: "NEUE WEGE", place: "Rheinbach", url: "https://www.ayurvedareisen.com/asien/indonesien/bali/" },
  { name: "Insight Reisen", place: "Zurich", url: "https://www.insight-reisen.com/reise/zen-resort-bali-bali" },
  { name: "indigourlaub", place: "Linz", url: "https://www.indigourlaub.com/reiselaender/bali/" },
  { name: "Ayurveda & Yoga Travel", place: "Bern", url: "https://www.ayurveda-yoga-travel.ch/reiseziel/asien/indonesien/yoga-und-ayurveda-im-zen-resort-bali" },
];

const IDEAS = [
  {
    number: "01",
    title: "Let guests ask first.",
    found: ["The retreat form has 18 fields, 11 of them required.", "A guest must pick room, package, duration and date before asking one question."],
    fix: "A first step with four fields. Health questions follow once you are in conversation.",
    shot: "shot-form", w: 2560, h: 5708, widths: [800, 1600], tall: true, alt: "The Yara Reservation Form with its required fields",
  },
  {
    number: "02",
    title: "Help guests choose.",
    found: ["Eight programmes, five durations, eight rooms.", "The same 7 nights cost IDR 38,000,000 on the home page and IDR 37,600,000 on the Panchakarma page."],
    fix: "Three questions lead to one recommended programme, with one price shown the same way everywhere.",
    shot: "shot-rates", w: 2880, h: 1500, widths: [1100, 2200], tall: false, alt: "The Rates page of yarawellness.com with prices in Indonesian rupiah",
  },
  {
    number: "03",
    title: "Make prices easy to trust.",
    found: ["Prices in rupiah only: the switch offers AUD, USD and GBP, no euro.", "The “all-inclusive” Rates page does not show what is included.", "A few typing slips in FAQ and form. I have the list."],
    fix: "Inclusions beside each price, the euro added, texts corrected.",
    shot: "shot-faq", w: 2200, h: 940, widths: [1100, 2200], tall: false, alt: "An opened answer in the YARA FAQ with two typing errors",
  },
];

const PRESENCE = ["Google Business", "TripAdvisor", "Booking & Expedia", "Retreat platforms", "Tour operators", "Direct bookings", "Enquiries & WhatsApp"];

const PACKAGES = [
  {
    key: "tuneup" as const,
    label: "Start small",
    title: "Booking & Website Optimization",
    points: ["Short first enquiry", "Guided retreat choice", "Clear prices with inclusions and euro", "Text corrections on every page"],
    time: "About 2 weeks",
  },
  {
    key: "test" as const,
    label: "The core idea",
    title: "German Market Entry",
    points: ["Three landing pages written in German", "German enquiry, prices in euro, travel info", "German search basics, optional Google Ads test", "Tracking and a review after 90 days"],
    time: "3 to 4 weeks, then 90 days of measuring. Ad budget separate.",
    main: true,
  },
  {
    key: "partner" as const,
    label: "For the trade",
    title: "European Distribution",
    points: ["Programme overview as a PDF, German and English", "Unlisted partner page with facts and photos", "List of suitable tour operators", "First letter in German, sent in your name"],
    time: "About 2 weeks",
  },
];

const ADDONS = [
  { key: "reviews" as const, title: "Review flow", text: "An honest review request after each retreat, timed with your 30-day follow-up." },
  { key: "followup" as const, title: "Enquiry follow-up", text: "Two or three helpful messages for people who enquire and then go quiet." },
];

export default function ProposalContent() {
  return (
    <>
      <Header className={styles.header} />
      <main className={`${styles.page} ${serif.variable} ${sans.variable}`}>
        <section className={styles.hero}>
          <Backdrop priority wide="hero" tall="hero-tall" alt="YARA Wellness seen from the air: the building among the trees in Tabanan, Bali" />
          <div className={`${styles.wrap} ${styles.heroText}`}>
            <p className={styles.eyebrow}>A practical growth proposal for YARA Wellness</p>
            <h1>More direct bookings. New guests from Europe.</h1>
            <p className={styles.lead}>Thank you for your yes. I&apos;m Jan. Here are the three ideas I promised, and one bigger one.</p>
            <p className={styles.signature}>YARA Wellness × Well Edge Creative</p>
          </div>
        </section>

        <nav className={styles.glance} aria-label="On this page">
          <ul className={styles.wrap}>
            {GLANCE.map((g) => (
              <li key={g.number}>
                <a href={g.href}>
                  <span>{g.number}</span>
                  <strong>{g.title}</strong>
                  {g.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Three ideas */}
        <section id="ideas" className={`${styles.wrap} ${styles.section}`}>
          <div className={`${styles.head} ${styles.rise}`}>
            <p className={styles.label}>Three ideas for your website</p>
            <h2>Strong programmes. A simpler way to book them.</h2>
            <p>What I saw on your website on 14 December 2026, and what I would do.</p>
          </div>
          {IDEAS.map((i) => (
            <article key={i.number} className={`${styles.idea} ${styles.rise}`}>
              <div>
                <span className={styles.number}>{i.number}</span>
                <h3>{i.title}</h3>
                <ul className={styles.found}>
                  {i.found.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <p className={styles.would}>{i.fix}</p>
              </div>
              <figure className={`${styles.shot} ${i.tall ? styles.shotTall : ""}`}>
                <Img name={i.shot} widths={i.widths} w={i.w} h={i.h} alt={i.alt} sizes="(max-width: 980px) 100vw, 560px" />
              </figure>
            </article>
          ))}
        </section>

        {/* Europe */}
        <section id="german" className={styles.dark}>
          <div className={`${styles.wrap} ${styles.section}`}>
            <div className={`${styles.head} ${styles.rise}`}>
              <p className={styles.label}>The bigger idea</p>
              <h2>Guests from Germany, Austria and Switzerland.</h2>
              <p>There, a doctor-led “Ayurveda-Kur” of one to three weeks is an established way to travel. YARA fits it well.</p>
            </div>
            <div className={styles.split}>
              <div className={styles.rise}>
                <ul className={styles.facts}>
                  <li>
                    <strong>Specialists already sell Ayurveda in Bali.</strong>
                    {OPERATORS.map((o, i) => (
                      <span key={o.name}>
                        <a href={o.url} target="_blank" rel="noopener noreferrer nofollow">{o.name}</a>{i < OPERATORS.length - 1 ? ", " : ". "}
                      </span>
                    ))}
                    All six list a Bali resort. None lists YARA.
                  </li>
                  <li>
                    <strong>You offer what these guests look for.</strong>
                    A resident physician, Panchakarma over 7 to 21 nights, a video consultation before arrival, 30 days of support after.
                  </li>
                  <li>
                    <strong>Your website does not speak to them yet.</strong>
                    No German page, no euro. The translation menu offers Chinese, French and Russian.
                  </li>
                  <li>
                    <strong>I can write for them.</strong>
                    German is my first language.
                  </li>
                </ul>
                <p className={styles.honest}>
                  <strong>How I see it</strong>
                  A test, not a promise: good pages, real visitors, clear numbers, and an honest recommendation after 90 days.
                </p>
                <p className={styles.source}>Operator pages opened on 14 December 2026.</p>
              </div>
              <div className={styles.rise}>
                <div className={styles.mock}>
                  <div className={styles.mockBar}>
                    <i /><i /><i />
                    <span>yarawellness.com/de/ayurveda-kur-bali</span>
                  </div>
                  <Img name="lounge" widths={[800, 1440]} w={16} h={9} alt="The lounge at YARA Wellness" sizes="(max-width: 980px) 100vw, 560px" />
                  <div className={styles.mockBody}>
                    <p className={styles.label}>Ayurveda-Kur auf Bali</p>
                    <h3 lang="de">Ärztlich begleitet. Persönlich geplant. Mitten im Grünen.</h3>
                    <ul className={styles.mockFacts} lang="de">
                      <li><b>7 bis 21 Nächte</b>Dauer nach Ihrem Ziel</li>
                      <li><b>Preis in Euro</b>pro Person, alles inklusive</li>
                      <li><b>Transfer</b>ab Flughafen Denpasar</li>
                    </ul>
                    <span className={styles.mockCta} lang="de">Unverbindlich anfragen</span>
                  </div>
                </div>
                <p className={styles.mockNote}>A sketch of a German page. Texts and address are examples.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Packages */}
        <section id="packages" className={`${styles.wrap} ${styles.section}`}>
          <div className={`${styles.head} ${styles.rise}`}>
            <p className={styles.label}>Ways to start</p>
            <h2>Three packages. Start with one, or take all three.</h2>
          </div>
          <div className={styles.packages}>
            {PACKAGES.map((p) => (
              <article key={p.key} className={`${styles.package} ${p.main ? styles.packageMain : ""} ${styles.rise}`}>
                <p className={styles.label}>{p.label}</p>
                <h3>{p.title}</h3>
                <ul>
                  {p.points.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <p className={styles.meta}>
                  <b>Time</b>
                  {p.time}
                </p>
                {PRICES[p.key] && <p className={styles.price}>{PRICES[p.key]}</p>}
              </article>
            ))}
          </div>
          <ul className={styles.addons}>
            {ADDONS.map((a) => (
              <li key={a.key} className={styles.rise}>
                <b>{a.title}</b>
                {a.text}
                {PRICES[a.key] && <p className={styles.price}>{PRICES[a.key]}</p>}
              </li>
            ))}
          </ul>
        </section>

        {/* For the call + who I am */}
        <section className={styles.sand}>
          <div className={`${styles.wrap} ${styles.section}`}>
            <div className={styles.about}>
              <div className={styles.rise}>
                <p className={styles.label}>For our first call</p>
                <h2>Where do your guests find you today?</h2>
                <p>Seven channels I would like to go through with you. They show where the next euro is best spent.</p>
                <ul className={styles.tags}>
                  {PRESENCE.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className={styles.rise}>
                <p className={styles.label}>Who is writing</p>
                <figure>
                  <img src={`${IMG}/vietnam-detox.webp`} alt="The Vietnam Detox website on laptop, tablet and phone" width={1536} height={1024} loading="lazy" />
                </figure>
                <p>
                  I&apos;m Jan, founder of Well Edge Creative. For Vietnam Detox, a guided fasting retreat, I led strategy, brand and
                  website design, in English, Vietnamese and German.
                </p>
                <Link href="/en/case-studies/vietnam-detox" className={styles.textLink}>
                  Read the case study
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Close */}
        <section className={styles.close}>
          <Backdrop wide="path" tall="path-tall" alt="" />
          <div className={`${styles.wrap} ${styles.closeText}`}>
            <h2>Would you like more guests from Europe in 2027?</h2>
            <p>Give me 30 minutes. Tell me what you are planning, and I&apos;ll tell you where I would begin.</p>
            <div className={styles.sign}>
              <img src="/assets/profile/profile-jan-2026-v3.webp" alt="Jan Brunnenkant" width={1254} height={1254} loading="lazy" />
              <p>
                <span>Jan Brunnenkant</span>
                Founder, Well Edge Creative
              </p>
            </div>
            <div className={styles.actions}>
              <Link href={CONTACT_URL} className={styles.primary}>
                Book a 30-minute call
              </Link>
              <a className={styles.secondary} href={`mailto:${MAIL}?subject=${encodeURIComponent("YARA Wellness × Well Edge Creative")}`}>
                Reply by email
              </a>
            </div>
          </div>
        </section>
        <p className={styles.credit}>
          Private proposal. Photos, video stills and screenshots are from yarawellness.com, checked on 14 December 2026 and shown pending your permission.
        </p>
      </main>
      <ProposalMotion selector={`.${styles.rise}`} />
    </>
  );
}

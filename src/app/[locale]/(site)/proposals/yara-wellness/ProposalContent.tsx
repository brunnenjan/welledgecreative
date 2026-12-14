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
  { number: "01", href: "#ideas", title: "Three ideas for the website", text: "What I promised in my email, with examples from your pages" },
  { number: "02", href: "#german", title: "A new market in Europe", text: "Guests from Germany, Austria and Switzerland" },
  { number: "03", href: "#packages", title: "Ways to start", text: "Clear scope, small first step" },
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

const LANDING_PAGES = [
  { title: "Ayurveda-Kur auf Bali", text: "The broad entry page: what a doctor-led stay at YARA is, for whom, how long, what it costs." },
  { title: "Panchakarma-Kur auf Bali", text: "Your 7 to 21 night Panchakarma programme, its three phases and the 30 days of support afterwards." },
  { title: "Ayurveda-Retreat bei Stress und Erschöpfung", text: "Your Stress Relief & Burnout Recovery programme, for people who need real rest." },
];

// How visitors get to the German pages: without this, three pages are not yet a test.
const REACH = [
  { title: "Search in German", text: "Pages built for the terms people really type. This grows steadily and needs more than 90 days to show its full effect." },
  { title: "A small ads test", text: "Optional. A modest Google Ads budget brings visitors within days, so the test gives a clear signal early." },
  { title: "Tour operators", text: "The partner materials open a second way to the same guests." },
  { title: "Tracking", text: "Every visit and enquiry is counted per page and per source." },
];

// Channels to look at together. Questions for the first call, not extra services.
const PRESENCE = [
  { area: "Google Business", ask: "How visible is YARA on Google Maps, and who looks after reviews and the profile?" },
  { area: "TripAdvisor", ask: "What do travellers from abroad find there before they decide?" },
  { area: "Booking & Expedia", ask: "How much of your occupancy depends on them, and at what commission?" },
  { area: "Retreat platforms", ask: "Which ones bring the right guests, and which only cost?" },
  { area: "Tour operators", ask: "Who already sells YARA in Europe, if anyone?" },
  { area: "Direct bookings", ask: "What share books with you directly, and what would one more point be worth?" },
  { area: "Enquiries & WhatsApp", ask: "Who answers, how fast, and what happens to those who go quiet?" },
];

const PACKAGES = [
  {
    key: "tuneup" as const,
    label: "Start small",
    title: "Booking & Website Optimization",
    text: "The three ideas from the top of this page, done properly.",
    points: [
      "Short first enquiry, health questions as a second step",
      "One booking page with two clear doors: stay or retreat",
      "Guided retreat choice with three questions",
      "Rates page with inclusions visible and prices in euro",
      "Text corrections across FAQ, forms and menus",
    ],
    time: "About 2 weeks",
    need: "Access to your WordPress, or your developer puts my work in",
  },
  {
    key: "test" as const,
    label: "The core idea",
    title: "German Market Entry",
    text: "Pages, visitors and numbers: a real test of the German-speaking market.",
    points: [
      "Three landing pages written in German, not machine-translated",
      "Enquiry form in German, prices in euro",
      "Getting there: flights, visa, transfer, best time, in plain words",
      "German search basics: the terms people use, titles, structure",
      "Optional: a small Google Ads test for a quick signal",
      "Tracking of visits and enquiries per page",
      "A joint review of the numbers after 90 days",
    ],
    time: "About 3 to 4 weeks, then 90 days of measuring",
    need: "Your approval of the texts. Any advertising budget is separate and paid by you directly.",
    main: true,
  },
  {
    key: "partner" as const,
    label: "For the trade",
    title: "European Distribution",
    text: "Everything a German-speaking tour operator needs to assess YARA.",
    points: [
      "Programme overview in German and English as a PDF",
      "An unlisted partner page with rooms, programmes, your Vaidya and photos",
      "A list of suitable operators and how each one takes in new hotels",
      "A first letter in German, sent in your name once you approve it",
    ],
    time: "About 2 weeks",
    need: "Your rates for partners and your photos in full size",
  },
];

const ADDONS = [
  { key: "reviews" as const, title: "Review flow", text: "A short, friendly request for an honest review after each retreat, timed with your 30-day follow-up. Wording, link page and a simple routine for your team." },
  { key: "followup" as const, title: "Enquiry follow-up", text: "Two or three helpful messages for people who enquire and then go quiet, plus a simple overview of open enquiries, in the tools you already use." },
];

export default function ProposalContent() {
  return (
    <>
      <Header className={styles.header} />
      <main className={`${styles.page} ${serif.variable} ${sans.variable}`}>
        {/* 01 Hero */}
        <section className={styles.hero}>
          <Backdrop priority wide="hero" tall="hero-tall" alt="YARA Wellness seen from the air: the building among the trees in Tabanan, Bali" />
          <div className={`${styles.wrap} ${styles.heroText}`}>
            <p className={styles.eyebrow}>A practical growth proposal for YARA Wellness</p>
            <h1>More direct bookings. New guests from Europe.</h1>
            <p className={styles.lead}>
              Thank you for your yes. I&apos;m Jan. Here are the three ideas I promised, with examples from your own pages, and a
              plan to reach guests in Germany, Austria and Switzerland.
            </p>
            <p className={styles.signature}>YARA Wellness × Well Edge Creative</p>
          </div>
        </section>

        {/* 02 At a glance */}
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

        {/* 03 Three ideas */}
        <section id="ideas" className={`${styles.wrap} ${styles.section}`}>
          <div className={`${styles.head} ${styles.rise}`}>
            <p className={styles.label}>Three ideas for your website</p>
            <h2>Your programmes are strong. The way to book them can be simpler.</h2>
            <p>
              I read your whole website on 14 December 2026. The newer pages, such as Panchakarma, are clear and well written.
              These three points would help a guest get from interest to enquiry.
            </p>
          </div>

          <article className={`${styles.idea} ${styles.rise}`}>
            <div>
              <span className={styles.number}>01</span>
              <h3>Let guests ask first, and fill in details later.</h3>
              <h4>What I saw</h4>
              <ul className={styles.found}>
                <li>“Book Now” opens a page with two choices. The retreat choice leads to the “Yara Reservation Form”.</li>
                <li>That form has 18 fields, 11 of them required. A guest has to pick a room, a room type, a package, a duration and a date before they can ask a single question.</li>
                <li>The date field asks for month first (MM/DD/YYYY). Most guests outside the US write the day first.</li>
                <li>The FAQ says guests can book through “our online booking system”, while retreats are booked by enquiry.</li>
              </ul>
              <h4>What I would do</h4>
              <p className={styles.would}>
                A first step with four fields: name, email or WhatsApp, what brings you here, and rough dates. Your team answers
                with a recommendation. The health questions follow as a second step, once the guest is in conversation with you.
              </p>
            </div>
            <figure className={`${styles.shot} ${styles.shotTall}`}>
              <Img name="shot-form" widths={[800, 1600]} w={2560} h={5708} alt="The Yara Reservation Form with its required fields" sizes="(max-width: 980px) 100vw, 560px" />
            </figure>
          </article>

          <article className={`${styles.idea} ${styles.rise}`}>
            <div>
              <span className={styles.number}>02</span>
              <h3>Help guests choose the right retreat.</h3>
              <h4>What I saw</h4>
              <ul className={styles.found}>
                <li>A guest chooses between eight programmes, five durations and eight rooms.</li>
                <li>Two menu entries, “Inflammation &amp; Autoimmune” and “Lightness Journey”, open the pages of two other programmes (Panchakarma and Agni Awakening).</li>
                <li>The same 7-night stay costs IDR 38,000,000 on the home page and IDR 37,600,000 on the Panchakarma page. A guest who compares will ask which one is right.</li>
                <li>You already write: <q>Not sure which suits you? Tell us your health concerns.</q> That is the right instinct.</li>
              </ul>
              <h4>What I would do</h4>
              <p className={styles.would}>
                A guided choice with three questions: what you are looking for, how much time you have, and whether you travel
                alone or as two. The answer is one recommended programme with its price range, and the short enquiry already
                filled in.
              </p>
            </div>
            <figure className={styles.shot}>
              <Img name="shot-rates" widths={[1100, 2200]} w={2880} h={1500} alt="The Rates page of yarawellness.com with prices in Indonesian rupiah" sizes="(max-width: 980px) 100vw, 560px" />
              <figcaption>Your Rates page. Prices are in rupiah, and the list of what is included is not visible here.</figcaption>
            </figure>
          </article>

          <article className={`${styles.idea} ${styles.rise}`}>
            <div>
              <span className={styles.number}>03</span>
              <h3>Make prices and details easy to trust.</h3>
              <h4>What I saw</h4>
              <ul className={styles.found}>
                <li>Prices are shown in rupiah. The currency switch offers AUD, USD and GBP, but no euro, and the Rates page sends guests to an external converter.</li>
                <li>The Rates page is titled “all-inclusive”, yet the list of inclusions does not appear on the page.</li>
                <li>The FAQ and the reservation form have a handful of typing slips, and two FAQ questions show the same answer. I have a list for you.</li>
              </ul>
              <h4>What I would do</h4>
              <p className={styles.would}>
One price for each stay, shown the same way everywhere, with the inclusions right beside it and the euro added. A
                careful pass over the texts comes with it. At your price level, this is what makes a guest feel safe to enquire.
              </p>
            </div>
            <figure className={styles.shot}>
              <Img name="shot-faq" widths={[1100, 2200]} w={2200} h={940} alt="An opened answer in the YARA FAQ with two typing errors" sizes="(max-width: 980px) 100vw, 560px" />
              <figcaption>One example from your FAQ.</figcaption>
            </figure>
          </article>
        </section>

        {/* 04 The hypothesis */}
        <section id="german" className={styles.dark}>
          <div className={`${styles.wrap} ${styles.section}`}>
            <div className={`${styles.head} ${styles.rise}`}>
              <p className={styles.label}>The bigger idea</p>
              <h2>Guests from Germany, Austria and Switzerland.</h2>
              <p>
                In German-speaking countries the “Ayurveda-Kur”, a doctor-led stay of one to three weeks, is an established way to
                travel, and YARA fits it well. I suggest we test it properly before you invest more.
              </p>
            </div>
            <div className={styles.split}>
              <div className={styles.rise}>
                <ul className={styles.facts}>
                  <li>
                    <strong>There are specialists who sell exactly this.</strong>
                    I opened the Bali pages of six German-language Ayurveda tour operators: {OPERATORS.map((o, i) => (
                      <span key={o.name}>
                        <a href={o.url} target="_blank" rel="noopener noreferrer nofollow">{o.name}</a> ({o.place}){i < OPERATORS.length - 1 ? ", " : ". "}
                      </span>
                    ))}
                    All six offer at least one Ayurveda resort in Bali. YARA is on none of these pages.
                  </li>
                  <li>
                    <strong>You already offer what these guests look for.</strong>
                    A resident Ayurvedic physician, classical Panchakarma over 7 to 21 nights, a video consultation before arrival,
                    airport transfer, and 30 days of support afterwards. All of this is on your website today.
                  </li>
                  <li>
                    <strong>Your website does not speak to them yet.</strong>
                    There is no German page. The translation menu offers Chinese, French and Russian, and prices have no euro.
                  </li>
                  <li>
                    <strong>They are already finding you.</strong>
                    One of your published guest reflections is from Germany.
                  </li>
                  <li>
                    <strong>I can write for them.</strong>
                    German is my first language. The website I designed for Vietnam Detox, a fasting retreat, runs in English, Vietnamese and German.
                  </li>
                </ul>
                <p className={styles.honest}>
                  <strong>How I see it</strong>
                  This is a test, and I treat it as one. Nobody can promise bookings from a new market. What I deliver is a
                  clean test: good pages, real visitors, clear numbers, and an honest recommendation at the end.
                </p>
                <p className={styles.source}>Operator pages opened on 14 December 2026. Their offers can change.</p>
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
                    <p lang="de">
                      Ihre Kur bei YARA beginnt mit einem Gespräch mit unserem Ayurveda-Arzt. Danach entsteht Ihr Plan: Behandlungen,
                      Ernährung und Ruhe, abgestimmt auf Sie.
                    </p>
                    <ul className={styles.mockFacts} lang="de">
                      <li><b>7 bis 21 Nächte</b>Dauer nach Ihrem Ziel</li>
                      <li><b>Preis in Euro</b>pro Person, alles inklusive</li>
                      <li><b>Transfer</b>ab Flughafen Denpasar</li>
                    </ul>
                    <span className={styles.mockCta} lang="de">Unverbindlich anfragen</span>
                  </div>
                </div>
                <p className={styles.mockNote}>A sketch of how a German page could open. Texts and address are examples.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 05 Building blocks */}
        <section className={styles.sand}>
          <div className={`${styles.wrap} ${styles.section}`}>
            <div className={`${styles.head} ${styles.rise}`}>
              <p className={styles.label}>The building blocks</p>
              <h2>Four pieces that work together.</h2>
              <p>You can take one, or combine them.</p>
            </div>
            <div className={styles.blocks}>
              <article className={`${styles.block} ${styles.blockWide} ${styles.rise}`}>
                <h3>Three German landing pages, as a market test</h3>
                <p>
                  Three pages, each for one thing people search for in German. They use your programmes as they are, written
                  freshly in German, with an enquiry in German, prices in euro and clear travel information.
                </p>
                <ul className={styles.pages}>
                  {LANDING_PAGES.map((l) => (
                    <li key={l.title}>
                      <b lang="de">{l.title}</b>
                      <span>{l.text}</span>
                    </li>
                  ))}
                </ul>
                <h4 className={styles.subhead}>How German-speaking guests reach these pages</h4>
                <ul className={styles.reach}>
                  {REACH.map((r) => (
                    <li key={r.title}>
                      <b>{r.title}</b>
                      <span>{r.text}</span>
                    </li>
                  ))}
                </ul>
                <p className={styles.mine}>
                  <strong>Good to know</strong>
                  Germany has strict rules on health promises in advertising. I write the German texts accordingly: what the
                  programme is and how it is supervised. Your retreats page already takes this tone.
                </p>
              </article>

              <article className={`${styles.block} ${styles.rise}`}>
                <h3>Materials for tour operators</h3>
                <p>The operators above compare resorts by the same few facts. I would put yours in one place.</p>
                <ul>
                  <li>Programme overview as a PDF: durations, what is included, rooms, your Vaidya&apos;s training</li>
                  <li>An unlisted partner page with photos and facts to download</li>
                  <li>A list of operators and how each takes in new hotels. Fit Reisen, for one, has a public page for hotel partners.</li>
                  <li>A first letter in German for you to send</li>
                </ul>
                <p className={styles.limit}>
                  <strong>Your part</strong>
                  The talks and the terms with each operator stay with you. I make sure you walk in well prepared.
                </p>
              </article>

              <article className={`${styles.block} ${styles.rise}`}>
                <h3>A simple way to collect reviews</h3>
                <p>German-speaking guests read reviews closely before a long stay far from home.</p>
                <ul>
                  <li>One friendly message after the retreat, asking for an honest review</li>
                  <li>A small page with direct links, so it takes a minute</li>
                  <li>No rewards and no filtering: every guest is asked, and every answer counts</li>
                </ul>
                <p className={styles.mine}>
                  <strong>An easy win</strong>
                  You already stay in touch for 30 days after a Panchakarma. That follow-up is the natural moment to ask.
                </p>
              </article>

              <article className={`${styles.block} ${styles.rise}`}>
                <h3>Follow-up for open enquiries</h3>
                <p>Someone who asks about a 14-night programme rarely books the same day.</p>
                <ul>
                  <li>Two or three helpful messages over a few weeks, written once and reused</li>
                  <li>A simple overview: who enquired, who was answered, who is still deciding</li>
                  <li>Built on what you already use: your form, your inbox, WhatsApp</li>
                </ul>
                <p className={styles.mine}>
                  <strong>An easy win</strong>
                  Offer the video consultation with your Vaidya as the next step in these messages. You already offer it
                  before arrival, and a conversation is what makes a guest trust a long programme.
                </p>
              </article>

            </div>
          </div>
        </section>

        {/* 06 Presence and distribution */}
        <section className={`${styles.wrap} ${styles.section}`}>
          <div className={`${styles.head} ${styles.rise}`}>
            <p className={styles.label}>Digital presence &amp; distribution</p>
            <h2>Where your guests find you, and what each channel costs.</h2>
            <p>
              A website is one channel among several. These are the questions I would like to go through with you on our first
              call. They decide where the next euro is best spent.
            </p>
          </div>
          <ul className={`${styles.presence} ${styles.rise}`}>
            {PRESENCE.map((p) => (
              <li key={p.area}>
                <b>{p.area}</b>
                <span>{p.ask}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 07 Packages */}
        <section id="packages" className={styles.sand}>
          <div className={`${styles.wrap} ${styles.section}`}>
          <div className={`${styles.head} ${styles.rise}`}>
            <p className={styles.label}>Ways to start</p>
            <h2>Three packages. Start with one, or take all three.</h2>
            <p>Each has a clear scope and a price we agree on before I begin. Together they form one European growth project.</p>
          </div>
          <div className={styles.packages}>
            {PACKAGES.map((p) => (
              <article key={p.key} className={`${styles.package} ${p.main ? styles.packageMain : ""} ${styles.rise}`}>
                <p className={styles.label}>{p.label}</p>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <ul>
                  {p.points.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <p className={styles.meta}>
                  <b>Time</b>
                  {p.time}
                  <b style={{ marginTop: 10 }}>What I need</b>
                  {p.need}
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
          </div>
        </section>

        {/* 08 How it works */}
        <section>
          <div className={`${styles.wrap} ${styles.section}`}>
            <div className={`${styles.head} ${styles.rise}`}>
              <p className={styles.label}>How we would work</p>
              <h2>Four steps, and you approve each one.</h2>
            </div>
            <ol className={styles.steps}>
              <li className={styles.rise}><b>A 30-minute call</b>You tell me where your guests come from today and what you want for 2027.</li>
              <li className={styles.rise}><b>Scope and price</b>You get one page: what I deliver, by when, for how much.</li>
              <li className={styles.rise}><b>Build and review</b>I write and build. Nothing goes live before you have read and approved it.</li>
              <li className={styles.rise}><b>Measure</b>We look at the numbers together and decide the next step.</li>
            </ol>
          </div>
        </section>

        {/* 08 Who I am */}
        <section className={`${styles.wrap} ${styles.section}`}>
          <div className={styles.about}>
            <div className={styles.rise}>
              <p className={styles.label}>Who is writing</p>
              <h2>I know retreat businesses: Vietnam Detox.</h2>
              <p>
                I&apos;m Jan, founder of Well Edge Creative, an independent studio for brands and websites, with more than seven
                years in digital design and development. For Vietnam Detox, a guided fasting retreat, I was responsible for
                strategy, brand, design and coordination. Their own developer handled the technical build.
              </p>
              <ul className={styles.rules}>
                <li>Digital strategy and website design</li>
                <li>Three languages: English, Vietnamese, German</li>
                <li>Retreat presentation and the guest&apos;s way to a booking</li>
              </ul>
              <Link href="/en/case-studies/vietnam-detox" className={styles.textLink}>
                Read the case study
              </Link>
            </div>
            <figure className={styles.rise}>
              <img src={`${IMG}/vietnam-detox.webp`} alt="The Vietnam Detox website on laptop, tablet and phone" width={1536} height={1024} loading="lazy" />
            </figure>
          </div>
        </section>

        {/* 09 Close */}
        <section className={styles.close}>
          <Backdrop wide="path" tall="path-tall" alt="" />
          <div className={`${styles.wrap} ${styles.closeText}`}>
            <h2>Would you like more guests from Europe in 2027?</h2>
            <p>
              Give me 30 minutes. Tell me where your guests come from today and what you are planning, and I&apos;ll tell you where
              I would begin.
            </p>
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
            <a className={styles.mail} href={`mailto:${MAIL}`}>
              {MAIL}
            </a>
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

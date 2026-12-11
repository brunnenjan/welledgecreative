/* eslint-disable @next/next/no-img-element -- photos and screenshots are pre-sized WebP files with their own srcSet. */
import Link from "next/link";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import Header from "@/components/Header";
import ProposalMotion from "../ProposalMotion";
import LivePreview from "./LivePreview";
import styles from "./kiko.module.css";

// A warm serif close to the one on kikotemaalcacao.com, with a plain sans for reading.
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--kk-serif",
});
const sans = DM_Sans({ subsets: ["latin"], variable: "--kk-sans" });

const MAIL = "jan@welledgecreative.com";
const IMG = "/proposals/kiko-temaal";

/**
 * Prices are Jan's decision. Leave a value null and the page shows no price for that package;
 * fill in a text such as "US$ 900" and it appears under the package.
 */
const PRICES: Record<"launch" | "care", string | null> = {
  launch: null,
  care: null,
};

/** Photography from kikotemaalcacao.com. */
function Img({
  name,
  widths,
  alt,
  sizes,
  w,
  h,
  className,
  priority,
}: {
  name: string;
  widths: number[];
  alt: string;
  sizes: string;
  w: number;
  h: number;
  className?: string;
  priority?: boolean;
}) {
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

const BUILT = [
  {
    title: "Your logo and labels",
    text: "I renewed your logo, the cacao tree and the owl, ready for the web, Instagram and print. I also designed the labels for your three cacao sizes: 200 g, 400 g and 1 kg.",
  },
  {
    title: "Your first website",
    text: "I built kikotemaalcacao.com: your experiences, your story and how to book. We worked on the texts and photos together.",
  },
  {
    title: "Direct bookings",
    text: "Every experience leads to your WhatsApp, with no middlemen and no commission.",
  },
  {
    title: "Your Tripadvisor page",
    text: "I set it up so that people looking for you can find you and leave their opinion.",
  },
];

const NEW = [
  {
    title: "The ceremony first",
    text: "Whoever arrives sees right away what the Conexión Kakaw is, how it goes in four steps, how long it lasts and how to book.",
  },
  {
    title: "All your experiences",
    text: "Sacred fire, temazcal, herbal bath, massage, workshop, cooking and plants, each with its own booking button.",
  },
  {
    title: "Programs and retreats",
    text: "The cacao training, the calendar course, the massage course and the W'ayeb pilgrimage, with all the details.",
  },
  {
    title: "The 20 Nahuales",
    text: "Your stones in a circle with their names. Anyone who types a birth date sees their Nahual and can ask you for a reading of their Mayan cross.",
  },
  {
    title: "Book in a minute",
    text: "Experience, date, people and language: the message arrives ready in your WhatsApp.",
  },
  {
    title: "Your story and your cacao",
    text: "Ana Navichoc, your path as an Ajqij, the meaning of Ki'Kotemaal and your cacao to take home.",
  },
];

// Left: checked on kikotemaalcacao.com on 10 December 2026. Right: the draft of the new website.
const COMPARE: [string, string][] = [
  [
    "The cacao ceremony button leads nowhere.",
    "Every button opens your WhatsApp with a ready message.",
  ],
  [
    "The announced dates have already passed.",
    "No old dates: each person asks for the day that suits them.",
  ],
  [
    "Test pages with sample text and an invented address.",
    "Only your pages, with your address in San Juan La Laguna.",
  ],
  ["English only.", "In Spanish. We add English in the first step."],
  [
    "On Google it is called “Home - kikotemaalcacao.com”.",
    "Title and description with Ki'Kotemaal Kakaw, Nana Mimi and the cacao ceremony.",
  ],
  [
    "About 12 MB when the page opens.",
    "About 2.5 MB when it opens: it loads fast even with a weak signal.",
  ],
];

const LAUNCH = [
  "We review together all the texts, durations and the meanings of the Nahuales",
  "Your website in English too, for those who travel",
  "Published on your domain kikotemaalcacao.com, in place of the current site",
  "Old links lead to the new pages, so nobody coming from Google gets lost",
  "Title, description and texts for Google with your name, your ceremonies and San Juan La Laguna",
  "Your Google Maps listing created or improved, with photos and the WhatsApp link",
  "Simple statistics: how many people visit your site and how many write to you",
  "One hour together to show you everything before we publish",
];

const CARE = [
  "Three months of support after publishing: if something technical fails, I fix it at no cost",
  "After that, you send me a voice note or a WhatsApp message with your new dates, texts or photos, and I put them on the site",
  "You pay only when you need a change. No monthly fee and no commitment",
  "If a volunteer helps you, I explain to them how to change the site",
];

const EXTRAS = [
  {
    title: "Film and photos with Luca and Clemens",
    text: "My colleagues from One Last Good Idea film with drone and camera: the lake, the fire, the cacao in your hands. A short video says in seconds what a text cannot.",
    link: { href: "/en/film", label: "See their work" },
  },
  {
    title: "Dedicated pages for your retreats",
    text: "For the next Wayeb and the facilitator training: program, what is included, frequently asked questions and booking with a deposit.",
  },
  {
    title: "Your Mayan calendar course online",
    text: "The course on the 20 Nahuales can already be taken online. A sign-up page with payment opens it to people all over the world.",
  },
  {
    title: "Your cacao, with online payment",
    text: "The new site already has a place for your cacao. If you also want to sell it to people who live far away, online payment is added.",
  },
];

const STEPS = [
  {
    when: "Week 1",
    what: "You tell me what to change. We correct texts, durations and Nahuales on the new site.",
  },
  { when: "Week 2", what: "The English version, Google and Google Maps." },
  {
    when: "Week 3",
    what: "I show you everything, and we publish the new site on kikotemaalcacao.com.",
  },
  {
    when: "Afterwards",
    what: "When you need a change, you send me the news and I take care of it. No monthly fee.",
  },
];

export default function ProposalContentEn() {
  return (
    <>
      <Header className={styles.header} />
      <main
        lang="en"
        className={`${styles.page} ${serif.variable} ${sans.variable}`}
      >
        {/* Hero */}
        <section className={styles.hero}>
          <Img
            priority
            name="hero"
            widths={[800, 1400, 2240]}
            w={2240}
            h={1600}
            sizes="(max-aspect-ratio: 7/5) 140vh, 100vw"
            className={styles.cover}
            alt="Nana Mimi holds up two cacao pods in front of the lake, in traditional dress"
          />
          <div className={`${styles.wrap} ${styles.heroText}`}>
            <p className={styles.eyebrow}>
              For Nana Mimi · Ki&apos;Kotemaal Kakaw
            </p>
            <h1>
              Every seeker
              <br />
              finds their ceremony.
            </h1>
            <p className={styles.lead}>
              Mimi, in August 2025, when I was with you in San Juan, I renewed
              your logo, designed your labels and built your first website in
              two weeks. Now I have prepared something more: the draft of a new
              website, with your photos, your texts and your stones of the 20
              Nahuales. I propose we publish it, so that it works for you every
              day, also while you are at the fire or in the temazcal.
            </p>
            <p className={styles.signature}>Jan · Well Edge Creative</p>
          </div>
        </section>

        {/* What she already has */}
        <section className={`${styles.wrap} ${styles.section}`}>
          <div className={`${styles.head} ${styles.rise}`}>
            <p className={styles.kicker}>What I did in August 2025</p>
            <h2>What you already have.</h2>
            <p>
              Your logo, your labels, your first website with direct bookings by
              WhatsApp and your Tripadvisor page. It is the base on which I
              built the new one.
            </p>
          </div>
          <div className={`${styles.devices} ${styles.rise}`}>
            <figure className={styles.laptop}>
              <Img
                name="shot-desktop"
                widths={[1400, 2400]}
                w={2400}
                h={1500}
                sizes="(max-width: 900px) 100vw, 860px"
                alt="Your kikotemaalcacao.com website on a computer"
              />
            </figure>
            <figure className={styles.phone}>
              <Img
                name="shot-mobile"
                widths={[600, 1170]}
                w={1170}
                h={2532}
                sizes="240px"
                alt="Your website on a phone"
              />
            </figure>
          </div>
          <ul className={styles.built}>
            {BUILT.map((b) => (
              <li key={b.title} className={styles.rise}>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* The new website */}
        <section className={styles.cream} aria-labelledby="preview">
          <div className={`${styles.wrap} ${styles.section}`}>
            <div className={`${styles.head} ${styles.rise}`}>
              <p className={styles.kicker}>Your new website</p>
              <h2 id="preview">It already exists. Try it right here.</h2>
              <p>
                A calm website, in Spanish, that invites people to live a cacao
                ceremony with you. Everything you see is made with your own
                photos, your texts and your carved stones.
              </p>
              <Link
                href="/en/proposals/kiko-temaal/web"
                className={styles.previewCta}
              >
                Open your new website
              </Link>
            </div>
            <LivePreview lang="en" />
            <ul className={styles.previewList}>
              {NEW.map((n) => (
                <li key={n.title} className={styles.rise}>
                  <strong>{n.title}</strong>
                  {n.text}
                </li>
              ))}
            </ul>
            <div className={`${styles.devices} ${styles.rise}`}>
              <figure className={styles.laptop}>
                <Img
                  name="new-nahuales"
                  widths={[1400, 2160]}
                  w={2160}
                  h={1350}
                  sizes="(max-width: 900px) 100vw, 860px"
                  alt="The 20 Nahuales in a circle with your stones, and a birth date field to discover your own"
                />
              </figure>
              <figure className={styles.phone}>
                <Img
                  name="new-mobile-nahual"
                  widths={[600, 1170]}
                  w={1170}
                  h={2532}
                  sizes="240px"
                  alt="The Nahuales on a phone, with names to tap"
                />
              </figure>
            </div>
            <p className={styles.previewNote}>
              It is a draft: we review the texts, the durations and the meanings
              of the Nahuales together.
            </p>
          </div>
        </section>

        {/* Before and after */}
        <section
          className={`${styles.wrap} ${styles.section}`}
          aria-labelledby="compare"
        >
          <div className={`${styles.head} ${styles.rise}`}>
            <p className={styles.kicker}>Today and with the new website</p>
            <h2 id="compare">What it lacks today, solved.</h2>
            <p>
              I reviewed your current website on 10 December 2026, on a computer
              and on a phone. Each point can make someone who is looking for you
              never get to write to you. The new website solves all of them.
            </p>
          </div>
          <div
            className={styles.compare}
            role="table"
            aria-label="Your website today and the new website"
          >
            <div className={styles.compareHead} role="row">
              <span role="columnheader">Your website today</span>
              <span role="columnheader">The new website</span>
            </div>
            {COMPARE.map(([before, after]) => (
              <div
                key={before}
                className={`${styles.compareRow} ${styles.rise}`}
                role="row"
              >
                <p role="cell">{before}</p>
                <p role="cell">{after}</p>
              </div>
            ))}
          </div>
          <div className={styles.proofs}>
            <figure className={`${styles.proof} ${styles.rise}`}>
              <Img
                name="shot-date"
                widths={[1400, 2400]}
                w={2400}
                h={1267}
                sizes="(max-width: 980px) 100vw, 580px"
                alt="The cacao ceremony on your current website: next date 27 December 2025, and the Book now button"
              />
              <figcaption>
                Your website today: a date from a year ago and a button that
                leads nowhere.
              </figcaption>
            </figure>
            <figure className={`${styles.proof} ${styles.rise}`}>
              <Img
                name="shot-about"
                widths={[1400]}
                w={1400}
                h={875}
                sizes="(max-width: 980px) 100vw, 580px"
                alt="The About page of your current website with the template's sample text"
              />
              <figcaption>
                kikotemaalcacao.com/about: still the template&apos;s sample
                page.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Photo band */}
        <div className={styles.band} aria-hidden="true">
          <Img
            name="drum"
            widths={[800]}
            w={1200}
            h={1600}
            sizes="25vw"
            alt=""
          />
          <Img
            name="fire"
            widths={[800]}
            w={1200}
            h={1600}
            sizes="25vw"
            alt=""
          />
          <Img
            name="grinding"
            widths={[480]}
            w={480}
            h={856}
            sizes="25vw"
            alt=""
          />
          <Img
            name="temazcal"
            widths={[800]}
            w={1400}
            h={1867}
            sizes="25vw"
            alt=""
          />
        </div>

        {/* Packages */}
        <section
          className={`${styles.wrap} ${styles.section}`}
          aria-labelledby="packages"
        >
          <div className={`${styles.head} ${styles.rise}`}>
            <p className={styles.kicker}>My proposal</p>
            <h2 id="packages">Two steps, and the rest whenever you want.</h2>
            <p>
              The new website is already made as a draft. What is missing is
              reviewing it with you and putting it on your domain. It is a
              working project and I want it to be affordable for you: I propose
              a special price, which we look at together calmly.
            </p>
          </div>
          <div className={styles.packages}>
            <article
              className={`${styles.package} ${styles.primaryPkg} ${styles.rise}`}
            >
              <p className={styles.pkgTag}>01 · One time · about 3 weeks</p>
              <h3>Publish your new website</h3>
              <p className={styles.pkgLead}>
                The new website, reviewed with you, in two languages and on your
                domain, ready for people to write to you.
              </p>
              <ul>
                {LAUNCH.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              {PRICES.launch && <p className={styles.price}>{PRICES.launch}</p>}
            </article>
            <article className={`${styles.package} ${styles.rise}`}>
              <p className={styles.pkgTag}>
                02 · When you need it · no monthly fee
              </p>
              <h3>Changes on request</h3>
              <p className={styles.pkgLead}>
                You take care of your ceremonies. I take care of keeping the
                website up to date.
              </p>
              <ul>
                {CARE.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              {PRICES.care && <p className={styles.price}>{PRICES.care}</p>}
            </article>
          </div>

          <div className={`${styles.extrasHead} ${styles.rise}`}>
            <h3>Later, if you wish</h3>
            <p>
              Ideas to grow. Each one is looked at separately, with no
              commitment.
            </p>
          </div>
          <ul className={styles.extras}>
            {EXTRAS.map((e) => (
              <li key={e.title} className={styles.rise}>
                <h4>{e.title}</h4>
                <p>{e.text}</p>
                {e.link && (
                  <Link href={e.link.href} className={styles.textLink}>
                    {e.link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>

        {/* Timeline */}
        <section className={styles.cream} aria-labelledby="steps">
          <div className={`${styles.wrap} ${styles.section}`}>
            <div className={`${styles.head} ${styles.rise}`}>
              <p className={styles.kicker}>How we continue</p>
              <h2 id="steps">In three weeks, your website is ready.</h2>
            </div>
            <ol className={styles.steps}>
              {STEPS.map((s) => (
                <li key={s.when} className={styles.rise}>
                  <strong>{s.when}</strong>
                  <p>{s.what}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Why Jan */}
        <section className={`${styles.wrap} ${styles.section}`}>
          <div className={`${styles.why} ${styles.rise}`}>
            <Img
              name="ceremony"
              widths={[800, 1200]}
              w={1200}
              h={1600}
              sizes="(max-width: 900px) 100vw, 460px"
              alt="Nana Mimi serves cacao to a group at an outdoor ceremony"
            />
            <div>
              <p className={styles.kicker}>Why me</p>
              <h2>
                I already know your website from the inside, and your story.
              </h2>
              <p>
                I built your website, I know every page and every photo. There
                is no need to start from zero or explain everything to someone
                new.
              </p>
              <p>
                I am Jan, founder of Well Edge Creative. I make brands and
                websites for retreats, yoga centers and small hotels, for
                example for Vietnam Detox, a guided fasting retreat.
              </p>
            </div>
          </div>
        </section>

        {/* Close */}
        <section className={styles.close}>
          <div className={`${styles.wrap} ${styles.closeText}`}>
            <img
              className={styles.closeLogo}
              src={`${IMG}/logo-600.webp`}
              alt="Ki'Kotemaal Kakaw logo"
              width={600}
              height={600}
              loading="lazy"
            />
            <h2>Shall we publish your new website?</h2>
            <p>
              Open the draft, look at it calmly and tell me what you like and
              what you would change. With your yes, in three weeks it is on
              kikotemaalcacao.com. It is a working project and I want it to be
              affordable for you: I propose a special price, and we agree on the
              way of payment together before we start.
            </p>
            <div className={styles.sign}>
              <img
                src="/assets/profile/profile-jan-2026-v3.webp"
                alt="Jan Brunnenkant"
                width={1254}
                height={1254}
                loading="lazy"
              />
              <p>
                <span>Jan Brunnenkant</span>
                Well Edge Creative
              </p>
            </div>
            <a
              className={styles.primary}
              href={`mailto:${MAIL}?subject=${encodeURIComponent("Ki'Kotemaal Kakaw × Well Edge Creative")}`}
            >
              Write to Jan
            </a>
            <p className={styles.mail}>{MAIL}</p>
          </div>
        </section>
        <p className={styles.credit}>
          Private proposal for Nana Mimi. Photos from kikotemaalcacao.com and
          from your archive.
        </p>
      </main>
      <ProposalMotion selector={`.${styles.rise}`} />
    </>
  );
}

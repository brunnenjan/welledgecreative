import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import ProposalMotion from "../ProposalMotion";
import styles from "../proposal.module.css";
import own from "./travelers.module.css";

/**
 * A short proposal for Travelers Club (Santo Domingo, Dominican Republic): a page of its own for
 * their biggest plan, the Monte Plata Waterfalls & Buggy Tour, and a week Claudia can update herself.
 * Facts were checked on jointravelersclub.com on 4 December 2026, on desktop and phone, including
 * the Spanish version, the sitemap and the privacy page. Photos and logo are theirs.
 */

const IMG = "/proposals/travelers-club";
const MOCKUP = "/en/proposals/travelers-club/waterfalls";

const STRIP = [
  { img: "group-ocean", alt: "Travelers Club members at a table by the sea" },
  { img: "dancing", alt: "Travelers Club members dancing at a night event" },
  { img: "baseball", alt: "Travelers Club members at a baseball game" },
  { img: "river", alt: "A Travelers Club group ready for river rafting" },
];

const QUESTIONS = [
  { q: "What exactly is included?", today: "Not on the site." },
  { q: "Where do we meet, and when are we back?", today: "“7:00 AM departure”, nothing more." },
  { q: "What should I bring?", today: "Not on the site." },
  { q: "Did others like it?", today: "One short review, near the top of the homepage, far from the tour." },
  { q: "How do I join?", today: "One WhatsApp button for the whole week. Then type out which plan, which day and how many." },
  { q: "Can a search lead me there?", today: "The site is one page, so there is no page for the tour a search could lead to." },
];

const PARTS = [
  {
    title: "Everything before the yes",
    text: "When, where you meet, when you are back, what is included and what to bring, all in the first scroll. Your review sits right next to it.",
  },
  {
    title: "Join in one tap",
    text: "Choose how many you are, see the total, and WhatsApp opens with the message ready. Claudia gets who, what and when in one message.",
  },
  {
    title: "A week Claudia runs herself",
    text: "The weekly plans come from one list she edits on her phone. A new plan, a new price, a cancelled class: changed in a minute, without a developer.",
  },
  {
    title: "One template for every plan",
    text: "Once the tour page works, every plan can get the same page: the salsa class, the history walk, the city tour. Each one in English and Spanish, each one findable.",
  },
];

const OFFER = {
  name: "The tour page and a week you run yourself",
  intro: "About 3 to 4 weeks, with time for your feedback. Built into your current site, in its look, once I’ve seen how it is set up.",
  steps: [
    {
      title: "Shape it together",
      time: "about 1 week",
      items: [
        "A short call about the tour and the week",
        "Details and photos of the tour, collected with you",
        "The page design, approved by you",
      ],
    },
    {
      title: "Build and launch",
      time: "about 2 to 3 weeks",
      items: [
        "The tour page, in English and Spanish",
        "Join with the message and total ready, on every plan",
        "The week, editable from Claudia’s phone",
        "Launched together with you",
      ],
    },
  ],
};

const EXTRAS = [
  "Pages for more plans, from the same template",
  "Monthly care: photos, texts and small changes",
  "Later, when you’re ready: online booking. Your privacy page already mentions it.",
];

const STEPS = [
  { title: "Talk it through", text: "A short call where we go through the mockup and you tell me what the tour really looks like." },
  { title: "Confirm", text: "I send a written offer with a price range, and we pick a start date. The fixed price follows once I’ve seen your setup." },
  { title: "Start", text: "We fill in the tour together. About a week later you approve the design, then I build." },
];

function Arrow() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ProposalContent() {
  return (
    <>
      <Header className={styles.header} />
      <main className={styles.page}>
        {/* Hero */}
        <section className={`${styles.wrap} ${styles.hero}`}>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <Link href="/en">Well Edge Creative</Link>
            <span aria-hidden="true">/</span>
            <span>Proposals</span>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Travelers Club</span>
          </nav>
          <Image src={`${IMG}/logo.webp`} alt="Travelers Club DR" width={200} height={103} className={own.heroLogo} priority />
          <p className={styles.eyebrow}>
            <span className={styles.dot} />
            An idea for Travelers Club
          </p>
          <h1>
            Your biggest day out
            <br />
            deserves its own page.
          </h1>
          <p className={styles.lead}>
            The Monte Plata Waterfalls &amp; Buggy Tour is the biggest plan of your week. Today it is one
            line on your homepage. Here is what its own page could look like, built from your site, your
            words and your colours.
          </p>
          <p className={styles.byline}>Jan Brunnenkant · Well Edge Creative · December 2026</p>
          <nav className={styles.jumpNav} aria-label="Sections">
            <a href="#today">Today</a>
            <a href="#mockup">Try the mockup</a>
            <a href="#parts">What it does</a>
            <a href="#options">The offer</a>
          </nav>
        </section>

        <div className={own.strip}>
          {STRIP.map((s) => (
            <div key={s.img} className={own.stripImg}>
              <Image src={`${IMG}/${s.img}.webp`} alt={s.alt} fill sizes="(max-width: 900px) 50vw, 25vw" />
            </div>
          ))}
        </div>
        <p className={own.stripNote}>All photos from jointravelersclub.com.</p>

        {/* Today */}
        <section id="today" className={`${styles.wrap} ${styles.section}`}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>
              <span className={styles.dot} />
              Today
            </p>
            <h2>RD$5,800 and a whole Sunday. People have questions first.</h2>
            <p>
              Your site does a lot right: real photos, something every day, and the line &ldquo;You
              don&apos;t have to know anyone.&rdquo; But the tour gets one sentence: &ldquo;Explore the
              waterfalls and ride a buggy through Monte Plata.&rdquo; Checked on 4 December 2026.
            </p>
          </div>
          <div className={own.qa}>
            <div className={own.qaHead} aria-hidden="true">
              <span>What a guest wants to know</span>
              <span>What your site says today</span>
            </div>
            {QUESTIONS.map((r) => (
              <div key={r.q} className={own.qaRow}>
                <p className={own.q}>{r.q}</p>
                <p className={own.a}>{r.today}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Mockup */}
        <section id="mockup" className={styles.softBand}>
          <div className={`${styles.wrap} ${styles.section}`}>
            <div className={styles.sectionHead}>
              <p className={styles.eyebrow}>
                <span className={styles.dot} />
                Try it · the tour page
              </p>
              <h2>Everything a guest needs, and one tap to join.</h2>
              <p>In your font, colours and words. Tap Join, choose how many you are, and see the message Claudia would get.</p>
            </div>
            <p className={styles.draftNote}>
              <strong>A mockup, not a finished design.</strong> Day, time, price, the review and the
              weekly plans are from your site. Everything marked in yellow is a placeholder, to fill in
              with you. The photo stands in until we have your waterfall and buggy shots.
            </p>
            <div className={styles.browser}>
              <div className={styles.browserBar}>
                <span className={styles.lights}>
                  <i />
                  <i />
                  <i />
                </span>
                <span className={styles.address}>jointravelersclub.com/monte-plata-waterfalls</span>
                <a href={MOCKUP} target="_blank" rel="noopener" className={styles.fullscreen}>
                  Open full screen ↗
                </a>
              </div>
              <iframe src={MOCKUP} title="Tour page mockup for Travelers Club" className={styles.frame} loading="lazy" />
              {/* On phones a page inside a page cannot be used well, so it opens on its own. */}
              <a href={MOCKUP} className={styles.phonePoster}>
                <Image src={`${IMG}/river.webp`} alt="" fill sizes="100vw" />
                <span className={styles.posterShade} />
                <span className={styles.posterText}>
                  <span className={styles.posterTitle}>Waterfalls &amp; buggies in Monte Plata</span>
                  <span className={`${styles.posterButton} ${own.posterButton}`}>Open the mockup →</span>
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* What it does */}
        <section id="parts" className={`${styles.wrap} ${styles.section}`}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>
              <span className={styles.dot} />
              What the page does
            </p>
            <h2>From &ldquo;that looks fun&rdquo; to &ldquo;we&apos;re in&rdquo;.</h2>
          </div>
          <div className={styles.grid2}>
            {PARTS.map((p, i) => (
              <article key={p.title} className={styles.card}>
                <span className={own.partNum}>{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Offer */}
        <section id="options" className={styles.softBand}>
          <div className={`${styles.wrap} ${styles.section}`}>
            <div className={`${styles.sectionHead} ${styles.center}`}>
              <p className={`${styles.eyebrow} ${styles.centerEyebrow}`}>
                <span className={styles.dot} />
                The offer
              </p>
              <h2>One page to start. You approve before I build.</h2>
            </div>
            <div className={own.offer}>
              <article className={`${styles.package} ${styles.featured}`}>
                <span className={styles.tag}>Recommended</span>
                <h3>{OFFER.name}</h3>
                <p className={styles.packageIntro}>{OFFER.intro}</p>
                <div className={own.offerSteps}>
                  {OFFER.steps.map((st, i) => (
                    <div key={st.title}>
                      <span className={own.offerNum}>{i + 1}</span>
                      <h4>{st.title}</h4>
                      <p className={own.offerTime}>{st.time}</p>
                      <ul>
                        {st.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
              <article className={styles.package}>
                <span className={styles.tag}>Optional, any time</span>
                <h3>Extras</h3>
                <p className={styles.packageIntro}>Nice to have, not needed to start.</p>
                <ul>
                  {EXTRAS.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </article>
            </div>
            <p className={styles.priceNote}>
              A fixed price, confirmed in writing once I&apos;ve seen your setup, paid in two parts: at the
              start and at launch.
            </p>
          </div>
        </section>

        {/* Next steps */}
        <section className={`${styles.wrap} ${styles.section}`}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>
              <span className={styles.dot} />
              How we move forward
            </p>
            <h2>Three simple steps.</h2>
          </div>
          <ol className={styles.steps}>
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className={styles.stepNum}>{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Close */}
        <section className={styles.darkBand}>
          <div className={`${styles.wrap} ${styles.section} ${styles.close}`}>
            <h2>Strangers once. Good stories forever. Let&apos;s get more people to Sunday.</h2>
            <p>I&apos;d love to walk you through the mockup in a short call.</p>
            <div className={styles.actions}>
              <Link href="/en/contact?type=discovery-call" className="btn btn-primary">
                Book a 30-minute call <Arrow />
              </Link>
              <a href="mailto:jan@welledgecreative.com" className={styles.lightLink}>
                jan@welledgecreative.com
              </a>
              <a href="https://wa.me/4915789150323" className={styles.lightLink}>
                WhatsApp
              </a>
            </div>
            <p className={styles.sign}>Jan Brunnenkant · Branding & Web Design · Well Edge Creative</p>
          </div>
        </section>
      </main>
      <ProposalMotion
        selector={[styles.card, styles.browser, styles.package, own.qaRow]
          .map((c) => `.${c}`)
          .join(",")}
      />
    </>
  );
}

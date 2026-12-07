/* eslint-disable @next/next/no-img-element */
import { CONTACT, PARTNERS, PRESS, STANDS, shot, wa } from "../data";
import { ASSETS, photo, pick, site, type Lang } from "../i18n";
import Gallery from "./Gallery";
import Levels from "./Levels";
import President from "./President";
import { Wave } from "./ui";
import s from "./site.module.css";

export default function Home({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const register = { href: CONTACT.eventbrite, target: "_blank", rel: "noopener noreferrer", "data-event": "register_cta" } as const;

  const journeys = [
    { img: shot("img_3626"), name: t("Patrocina", "Sponsor"), text: t("Pon tu marca ante compradores, inversionistas y medios, en el escenario, la playa y las pantallas.", "Put your brand in front of buyers, investors and media, on stage, on the beach and on screen."), to: site(lang, "sponsor"), cta: t("Ver el patrocinio", "Explore sponsorship"), event: "sponsor_cta" },
    { img: shot("img_4357"), name: t("Expón", "Exhibit"), text: t("Presenta tus proyectos cara a cara en un stand montado frente al mar.", "Present your projects face to face at a built stand by the sea."), to: site(lang, "exhibit"), cta: t("Ver los stands", "See the stands"), event: "exhibit_cta" },
    { img: photo("hero-punta-popy-1600"), name: t("Visita", "Visit"), text: t("Propiedades, música, sabor y deporte durante cinco días. Entrada gratis.", "Property, music, food and sport for five days. Free entry."), to: site(lang, "visit"), cta: t("Planear la visita", "Plan your visit"), event: "visit_cta" },
  ];

  const worlds: [string, string][] = [
    [t("Invertir y hacer negocios", "Invest and do business"), t("Proyectos y preventas, open house privado, conferencias y paneles.", "Projects and pre-sales, private open house, talks and panels.")],
    [t("Música y fiesta", "Music and nights"), t("Conciertos en vivo, DJ y bailes, Reina y Miss Festival.", "Live concerts, DJs and dancing, Festival Queen and Miss Festival.")],
    [t("Playa y deporte", "Beach and sport"), t("Voleibol de playa, carreras, kitesurf, excursiones y catamarán.", "Beach volleyball, races, kitesurf, excursions and catamaran.")],
    [t("Sabor y cultura", "Food and culture"), t("Food court, mercadillo hippie y 10 países invitados, dos por día.", "Food court, hippie market and 10 guest countries, two a day.")],
  ];

  return (
    <>
      <section className={s.welcome}>
        <div className={s.welcomeText}>
          <h1>
            <img src={`${ASSETS}/logo.webp`} alt={t("2.º Festival Internacional Inmobiliario de Las Terrenas, Samaná", "2nd Las Terrenas International Real Estate Festival, Samaná")} width={1321} height={917} />
          </h1>
          <p className={s.when}>{t("21 – 25 de enero 2027", "January 21 – 25, 2027")}<span>{t("Playa Punta Popy, Las Terrenas · Entrada gratis", "Playa Punta Popy, Las Terrenas · Free entry")}</span></p>
          <p className={s.claim}>{t("Donde la inversión se encuentra con el paraíso.", "Where real estate meets paradise.")}</p>
          <div className={s.actions}>
            <a className={`${s.btn} ${s.primary}`} {...register}>{t("Registro gratis", "Register for free")}</a>
            <a className={`${s.btn} ${s.ghost}`} href={site(lang, "sponsor")} data-event="sponsor_cta">{t("Patrocinar", "Sponsor")}</a>
            <a className={s.textLink} href={site(lang, "exhibit")} data-event="exhibit_cta">{t("Exponer", "Exhibit")}</a>
          </div>
        </div>
        <figure className={s.welcomePhoto}>
          <img src={photo("beach-bay")} alt={t("Playa Bonita, Las Terrenas, desde el aire", "Playa Bonita, Las Terrenas, from above")} />
          <figcaption>Playa Bonita, Las Terrenas</figcaption>
        </figure>
      </section>

      <div className={s.trust}>
        <p>{t("Ya nos acompañan", "Already on board")}</p>
        <ul>
          {PARTNERS.map((p) => (
            <li key={p.name}><img src={p.src} alt={p.name} loading="lazy" /></li>
          ))}
        </ul>
      </div>

      <section className={`${s.section} ${s.statement}`}>
        <h2>{t("Cinco días en los que la inversión, los negocios y el Caribe se encuentran en la misma playa.", "Five days when investment, business and the Caribbean meet on the same beach.")}</h2>
        <dl className={s.ledger}>
          <div><dt>5</dt><dd>{t("días frente al mar, 60 horas de actividades", "days by the sea, 60 hours of activities")}</dd></div>
          <div><dt>3,000</dt><dd>{t("visitantes al día, proyección (conservador: 2,000)", "visitors a day, projected (conservative: 2,000)")}</dd></div>
          <div><dt>61</dt><dd>{t("países en la convocatoria internacional", "countries in the international call")}</dd></div>
        </dl>
      </section>

      <section className={s.section} id="participate">
        <div className={s.journeys}>
          {journeys.map((j) => (
            <article key={j.name}>
              <img src={j.img} alt="" loading="lazy" />
              <div>
                <h2>{j.name}</h2>
                <p>{j.text}</p>
                <a className={s.textLink} href={j.to} data-event={j.event}>{j.cta} →</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={s.section} id="sponsor">
        <header className={s.head}>
          <h2>{t("Tres formas de poner tu marca en el festival", "Three ways to put your brand at the festival")}</h2>
          <p className={s.headText}>{t("Stands desde", "Stands from")} <a href={site(lang, "exhibit")}>{STANDS[0].price}</a>. {t("Precios en USD, sin ITBIS (18 %).", "Prices in USD, ITBIS (18%) not included.")}</p>
        </header>
        <Levels lang={lang} />
      </section>

      <section className={s.story} id="story">
        <figure>
          <img src={shot("img_3780")} alt={t("Premiados de la primera edición", "Award winners at the first edition")} loading="lazy" />
        </figure>
        <header className={s.head}>
          <h2>{t("Así empezó", "This is how it started")}</h2>
          <p className={s.headText}>{t("El 9 y 10 de mayo de 2026, desarrolladores, agentes, inversionistas e instituciones se reunieron en Las Terrenas. Nueve medios lo contaron.", "On May 9 and 10, 2026 developers, agents, investors and institutions met in Las Terrenas. Nine media outlets reported it.")}</p>
          <a className={s.textLink} href={site(lang, "about", "gallery")}>{t("Ver las 17 fotos →", "See all 17 photos →")}</a>
        </header>
        <Gallery lang={lang} className={s.strip} pick={["img_4297", "img_4071", "img_3485", "img_4217"]} />
        <p className={s.pressWord}>
          {t("En la prensa:", "In the press:")}
          {PRESS.map((p) => (
            <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer">{p.outlet}</a>
          ))}
        </p>
      </section>

      <section className={`${s.section} ${s.experience}`} id="experience">
        <div className={s.experienceText}>
          <h2>{t("Ven por las propiedades. Quédate por el Caribe.", "Come for the property. Stay for the Caribbean.")}</h2>
          <dl>
            {worlds.map(([name, text]) => (
              <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
            ))}
          </dl>
          <a className={s.textLink} href={site(lang, "programme")}>{t("Ver todo el programa →", "See the full programme →")}</a>
        </div>
        <figure><img src={shot("img_4053")} alt={t("Escenario de noche en la primera edición", "Night stage at the first edition")} loading="lazy" /></figure>
        <figure><img src={photo("beach-sail")} alt={t("Palmeras y agua turquesa en Samaná", "Palms and turquoise water in Samaná")} loading="lazy" /></figure>
      </section>

      <President lang={lang} />

      <section className={s.invite}>
        <Wave top />
        <h2>{t("Nos vemos en la playa.", "See you on the beach.")}</h2>
        <div className={s.actions}>
          <a className={`${s.btn} ${s.primary}`} {...register}>{t("Registro gratis", "Register for free")}</a>
          <a className={`${s.btn} ${s.light}`} href={wa(t("Hola, tengo una propuesta para el 2.º Festival.", "Hello, I have a proposal for the 2nd Festival."))} data-event="whatsapp_click">WhatsApp</a>
          <a className={s.textLink} href={`mailto:${CONTACT.email}`} data-event="email_click">{CONTACT.email}</a>
        </div>
      </section>
    </>
  );
}

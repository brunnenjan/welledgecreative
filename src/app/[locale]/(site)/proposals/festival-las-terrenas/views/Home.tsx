/* eslint-disable @next/next/no-img-element */
import { CONTACT, PARTNERS, PRESS, STANDS, wa } from "../data";
import { ASSETS, photo, pick, site, type Lang } from "../i18n";
import Levels from "./Levels";
import President from "./President";
import { Wave } from "./ui";
import s from "./site.module.css";

export default function Home({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const register = { href: CONTACT.eventbrite, target: "_blank", rel: "noopener noreferrer", "data-event": "register_cta" } as const;
  const list = (es: string, en: string) => t(es, en).split("|");

  const ribbon = list(
    "Conciertos|Voleibol de playa|Preventas|Food court|Kitesurf|10 países invitados|Mercadillo hippie|Miss Festival|Conferencias|Catamarán|Exhibición de vehículos|Zona infantil",
    "Concerts|Beach volleyball|Pre-sales|Food court|Kitesurf|10 guest countries|Hippie market|Miss Festival|Talks|Catamaran|Vehicle show|Kids’ zone",
  );

  const worlds = [
    { img: "hero-img_4313-1600", tone: "ocean", name: t("Invertir y hacer negocios", "Invest and do business"), items: list("Proyectos y preventas|Open house privado|Conferencias y paneles|Encuentros con inversionistas", "Projects and pre-sales|Private open house|Talks and panels|Meetings with investors") },
    { img: "ed1-img_4053-1600", tone: "coral", name: t("Música y fiesta", "Music and nights"), items: list("Conciertos y música en vivo|DJ y bailes|Reina y Miss Festival|Escenario frente al mar", "Concerts and live music|DJs and dancing|Festival Queen and Miss Festival|Seafront stage") },
    { img: "beach-bay", tone: "turq", name: t("Playa y deporte", "Beach and sport"), items: list("Voleibol de playa|Carreras running y bici|Exhibición de kitesurf|Excursiones y catamarán", "Beach volleyball|Running and bike races|Kitesurf show|Excursions and catamaran") },
    { img: "hero-img_4366-1600", tone: "orange", name: t("Sabor y cultura", "Food and culture"), items: list("Food court|Mercadillo hippie|10 países invitados, 2 por día|Concentración de vehículos", "Food court|Hippie market|10 guest countries, 2 a day|Vehicle meet-up") },
  ];

  const story = [
    ["hero-img_3780-1600", t("Entrega de reconocimientos", "Award ceremony")],
    ["ed1-img_4116-1600", t("Visitantes en los stands", "Visitors at the stands")],
    ["hero-img_4075-1600", t("Estudio de entrevistas", "Interview studio")],
    ["ed1-img_3626-1600", t("En el escenario", "On stage")],
  ];

  const ways = [
    { img: "hero-img_3780-1600", name: t("Patrocina", "Sponsor"), text: t("Visibilidad, relaciones y presencia de marca ante compradores, inversionistas y medios.", "Visibility, relationships and brand presence with buyers, investors and media."), to: site(lang, "sponsor"), cta: t("Ver el patrocinio", "Explore sponsorship"), event: "sponsor_cta" },
    { img: "ed1-img_4116-1600", name: t("Expón", "Exhibit"), text: t("Conversaciones cara a cara en un stand montado frente al mar.", "Face to face conversations at a built stand by the sea."), to: site(lang, "exhibit"), cta: t("Ver los stands", "See the stands"), event: "exhibit_cta" },
    { img: "beach-sail", name: t("Visita", "Visit"), text: t("Propiedades, música, sabor y deporte durante cinco días. Entrada gratis.", "Property, music, food and sport for five days. Free entry."), to: site(lang, "visit"), cta: t("Planear la visita", "Plan your visit"), event: "visit_cta" },
  ];

  return (
    <>
      <section className={s.welcome}>
        <div className={s.welcomeText}>
          <h1>
            <img src={`${ASSETS}/logo.webp`} alt={t("2.º Festival Internacional Inmobiliario de Las Terrenas, Samaná", "2nd Las Terrenas International Real Estate Festival, Samaná")} width={1321} height={917} />
          </h1>
          <p className={s.hello}>{t("¡Te esperamos en la playa!", "Meet us on the beach!")}</p>
          <p className={s.when}>{t("21 – 25 de enero 2027 · Playa Punta Popy", "January 21 – 25, 2027 · Playa Punta Popy")}</p>
          <p className={s.claim}>{t("Donde la inversión se encuentra con el paraíso.", "Where real estate meets paradise.")}</p>
          <p>{t("Propiedades internacionales, negocios, música y playa durante cinco días frente al mar. La entrada es gratis.", "International property, business, music and beach for five days by the sea. Entry is free.")}</p>
          <div className={s.actions}>
            <a className={`${s.btn} ${s.primary}`} {...register}>{t("Registro gratis", "Register for free")}</a>
            <a className={`${s.btn} ${s.dim}`} href={site(lang, "sponsor")} data-event="sponsor_cta">{t("Patrocinar", "Sponsor")}</a>
            <a className={`${s.btn} ${s.ghost}`} href={site(lang, "exhibit")} data-event="exhibit_cta">{t("Exponer", "Exhibit")}</a>
          </div>
        </div>
        <div className={s.collage}>
          <img src={photo("beach-bay")} alt={t("Playa Bonita, Las Terrenas, desde el aire", "Playa Bonita, Las Terrenas, from above")} />
          <img src={photo("hero-img_3780-1600")} alt={t("Premiados en la primera edición", "Award winners at the first edition")} />
          <img src={photo("ed1-img_4116-1600")} alt={t("Visitantes en un stand", "Visitors at a stand")} />
          <span className={s.badge}><strong>{t("Gratis", "Free")}</strong>{t("entrada general", "general entry")}</span>
        </div>
      </section>

      <div className={s.ribbon} aria-hidden="true">
        <div>
          {[0, 1].map((n) => (
            <ul key={n}>
              {ribbon.map((word) => (
                <li key={word}>{word}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className={s.trust}>
        <p>{t("Ya nos acompañan", "Already on board")}</p>
        <ul>
          {PARTNERS.map((p) => (
            <li key={p.name}><img src={p.src} alt={p.name} loading="lazy" /></li>
          ))}
        </ul>
        <a href={site(lang, "about", "press")}>{t("La 1.ª edición en la prensa →", "The 1st edition in the press →")}</a>
      </div>

      <section className={s.section}>
        <header className={s.center}>
          <p className={s.kicker}>{t("La oportunidad", "The opportunity")}</p>
          <h2>{t("Cinco días donde se encuentran inversión, negocios y Caribe", "Five days where investment, business and the Caribbean meet")}</h2>
        </header>
        <ul className={s.numbers}>
        <li><strong>5</strong><span>{t("días frente al mar", "days by the sea")}</span></li>
        <li><strong>60</strong><span>{t("horas de actividades", "hours of activities")}</span></li>
        <li><strong>3,000</strong><span>{t("visitantes al día (proyección; conservador 2,000)", "visitors a day (projected; conservative 2,000)")}</span></li>
        <li><strong>61</strong><span>{t("países en la convocatoria", "countries in the call")}</span></li>
      </ul>

      </section>

      <section className={s.section} id="participate">
        <header className={s.center}>
          <p className={s.kicker}>{t("Participa", "Take part")}</p>
          <h2>{t("Tres formas de ser parte", "Three ways to take part")}</h2>
        </header>
        <div className={s.ways}>
          {ways.map((w) => (
            <article key={w.name}>
              <img src={photo(w.img)} alt="" loading="lazy" />
              <h3>{w.name}</h3>
              <p>{w.text}</p>
              <a className={`${s.btn} ${s.dim}`} href={w.to} data-event={w.event}>{w.cta}</a>
            </article>
          ))}
        </div>
      </section>

      <section className={s.section} id="sponsor">
        <header className={s.center}>
          <p className={s.kicker}>{t("Patrocinio y stands 2027", "Sponsorship and stands 2027")}</p>
          <h2>{t("Pon tu marca en el centro del festival", "Put your brand at the heart of the festival")}</h2>
        </header>
        <Levels lang={lang} />
        <div className={s.centerActions}>
          <a className={`${s.btn} ${s.primary}`} href={site(lang, "sponsor")} data-event="sponsor_cta">{t("Ver la página de patrocinio", "See the sponsorship page")}</a>
          <a className={s.textLink} href={site(lang, "exhibit")}>{t("Stands desde", "Stands from")} {STANDS[0].price} →</a>
        </div>
      </section>

      <section className={s.section} id="story">
        <header className={s.center}>
          <p className={s.kicker}>{t("1.ª edición · 9 y 10 de mayo 2026", "1st edition · May 9 and 10, 2026")}</p>
          <h2>{t("Así empezó", "This is how it started")}</h2>
          <p className={s.headText}>{t("Desarrolladores, agentes, inversionistas e instituciones, con conferencias, paneles y reconocimientos. Nueve medios lo contaron.", "Developers, agents, investors and institutions, with talks, panels and awards. Nine media outlets reported it.")}</p>
        </header>
        <div className={s.album}>
          {story.map(([img, caption]) => (
            <figure key={img}>
              <img src={photo(img)} alt={caption} loading="lazy" />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className={s.pressWord}>
          {t("En la prensa:", "In the press:")}
          {PRESS.map((p) => (
            <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer">{p.outlet}</a>
          ))}
        </p>
      </section>

      <section className={s.lagoon} id="experience">
        <Wave top />
        <div className={s.inner}>
          <header className={s.center}>
            <p className={s.kicker}>{t("Para visitantes", "For visitors")}</p>
            <h2>{t("Ven por las propiedades. Quédate por el Caribe.", "Come for the property. Stay for the Caribbean.")}</h2>
          </header>
          <div className={s.worlds}>
            {worlds.map((w) => (
              <article key={w.name} data-tone={w.tone}>
                <img src={photo(w.img)} alt="" loading="lazy" />
                <h3>{w.name}</h3>
                <ul>
                  {w.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className={s.centerActions}>
            <a className={`${s.btn} ${s.primary}`} {...register}>{t("Registro gratis", "Register for free")}</a>
            <a className={`${s.btn} ${s.ghost}`} href={site(lang, "programme")}>{t("Ver todo el programa", "See the full programme")}</a>
          </div>
        </div>
      </section>

      <President lang={lang} />

      <section className={s.invite}>
        <Wave top />
        <h2>{t("Nos vemos en la playa.", "See you on the beach.")}</h2>
        <p>{t("Visita, expón o patrocina. Si tienes otra idea, escríbenos.", "Visit, exhibit or sponsor. If you have another idea, write to us.")}</p>
        <div className={s.centerActions}>
          <a className={`${s.btn} ${s.primary}`} {...register}>{t("Registro gratis", "Register for free")}</a>
          <a className={`${s.btn} ${s.light}`} href={wa(t("Hola, tengo una propuesta para el 2.º Festival.", "Hello, I have a proposal for the 2nd Festival."))} data-event="whatsapp_click">WhatsApp</a>
          <a className={`${s.btn} ${s.light}`} href={`mailto:${CONTACT.email}`} data-event="email_click">{CONTACT.email}</a>
        </div>
      </section>
    </>
  );
}

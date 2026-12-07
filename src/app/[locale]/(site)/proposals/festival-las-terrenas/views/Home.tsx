/* eslint-disable @next/next/no-img-element */
import { CONTACT, OTHER_SPACES, PARTNERS, PRESS, STANDS, wa } from "../data";
import { ASSETS, from, photo, pick, site, type Lang } from "../i18n";
import Levels from "./Levels";
import President from "./President";
import { Faq, Wave } from "./ui";
import s from "./site.module.css";

export default function Home({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const l = from(lang);
  const register = { href: CONTACT.eventbrite, target: "_blank", rel: "noopener noreferrer", "data-event": "register_cta" } as const;
  const ask = (page: "sponsor" | "exhibit", interest: string) => `${site(lang, page)}?interest=${encodeURIComponent(interest)}#enquiry`;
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
    ["ed1-img_4357-1600", t("Anfitriones", "Hosts")],
    ["ed1-img_3485-1600", t("Merch oficial", "Official merch")],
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
            <a className={`${s.btn} ${s.dim}`} href="#sponsor" data-event="sponsor_cta">{t("Patrocinar", "Sponsor")}</a>
            <a className={`${s.btn} ${s.ghost}`} href="#exhibit" data-event="exhibit_cta">{t("Exponer", "Exhibit")}</a>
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

      <ul className={s.numbers}>
        <li><strong>5</strong><span>{t("días frente al mar", "days by the sea")}</span></li>
        <li><strong>60</strong><span>{t("horas de actividades", "hours of activities")}</span></li>
        <li><strong>3,000</strong><span>{t("visitantes al día (proyección; conservador 2,000)", "visitors a day (projected; conservative 2,000)")}</span></li>
        <li><strong>61</strong><span>{t("países en la convocatoria", "countries in the call")}</span></li>
      </ul>

      <section className={s.section} id="sponsor">
        <header className={s.center}>
          <p className={s.kicker}>{t("Patrocinio 2027 · abierto ahora", "Sponsorship 2027 · open now")}</p>
          <h2>{t("Pon tu marca en el centro del festival", "Put your brand at the heart of the festival")}</h2>
          <p className={s.headText}>{t("Cinco días frente a compradores, inversionistas, desarrolladores y medios. Elige tu nivel.", "Five days in front of buyers, investors, developers and media. Choose your level.")}</p>
        </header>
        <Levels lang={lang} />
        <div className={s.centerActions}>
          <a className={`${s.btn} ${s.ghost}`} href={site(lang, "sponsor", "packages")}>{t("Comparar los 7 paquetes", "Compare all 7 packages")}</a>
          <a className={`${s.btn} ${s.ghost}`} href={`${ASSETS}/prospectus-${lang}.pdf`} download data-event="prospectus_download">{t("Descargar dossier (PDF)", "Download prospectus (PDF)")}</a>
          <a className={s.textLink} href={site(lang, "sponsor", "experiences")}>{t("Patrocinar una experiencia →", "Sponsor an experience →")}</a>
        </div>
        <div className={s.board}>
          <p>{t("Ya nos acompañan", "Already on board")}</p>
          <ul>
            {PARTNERS.map((p) => (
              <li key={p.name}><img src={p.src} alt={p.name} loading="lazy" /></li>
            ))}
          </ul>
        </div>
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
          <div className={s.extras}>
            <div>
              <h3>{t("Con niños", "With kids")}</h3>
              <p>{t("Zona infantil supervisada: primera hora gratis, después RD$500 por niño al día.", "Supervised kids’ zone: first hour free, then RD$500 per child per day.")}</p>
            </div>
            <div>
              <h3>{t("Pase VIP · US$500", "VIP pass · US$500")}</h3>
              <p>{t("Un día en el VIP Lounge con comida, bebidas y asiento preferencial.", "One day in the VIP Lounge with food, drinks and preferred seating.")}</p>
              <a href={wa(t("Hola, quiero un pase VIP.", "Hello, I would like a VIP pass."))} data-event="whatsapp_click">{t("Pedir por WhatsApp →", "Ask on WhatsApp →")}</a>
            </div>
            <div>
              <h3>{t("¿La próxima Reina?", "The next Queen?")}</h3>
              <p>{t("Casting virtual para jóvenes de 17 a 25 años nacidas en Samaná. Cierra el 10 de enero de 2027.", "Online casting for women aged 17 to 25 born in Samaná. Closes January 10, 2027.")}</p>
              <a href="https://festivaldelasterrenas.com/reina.html" target="_blank" rel="noopener noreferrer">{t("Inscribirse al casting →", "Join the casting →")}</a>
            </div>
          </div>
          <div className={s.centerActions}>
            <a className={`${s.btn} ${s.primary}`} {...register}>{t("Registro gratis", "Register for free")}</a>
            <a className={`${s.btn} ${s.ghost}`} href={site(lang, "programme")}>{t("Ver todo el programa", "See the full programme")}</a>
          </div>
        </div>
      </section>

      <section className={s.section} id="exhibit">
        <header className={s.center}>
          <p className={s.kicker}>{t("Para expositores", "For exhibitors")}</p>
          <h2>{t("Tu stand frente al mar", "Your stand by the sea")}</h2>
          <p className={s.headText}>{t("Montado y listo: paneles impresos, counter, silla, corriente y luces. Sin ITBIS (18 %).", "Built and ready: printed panels, counter, chair, power and lights. Excluding ITBIS (18%).")}</p>
        </header>
        <ul className={s.stands}>
          {STANDS.map((stand, i) => (
            <li key={stand.id}>
              <img src={photo(`stand-${i + 1}-900`)} alt={`${t("Ilustración", "Illustration")}: ${stand.name}`} loading="lazy" />
              <h3>{stand.name}</h3>
              <p className={s.price}>{stand.price}</p>
              <p>{stand.area} · {l(stand.text)}</p>
              <a className={`${s.btn} ${s.dim}`} href={ask("exhibit", `${stand.name} (${stand.price})`)} data-event="exhibit_cta">{t("Solicitar", "Request")}</a>
            </li>
          ))}
        </ul>
        <ul className={s.otherSpaces}>
          {OTHER_SPACES.map((x) => (
            <li key={x.name[1]}>
              <a href={ask("exhibit", `${l(x.name)} (${x.price})`)}>
                <span>{l(x.name)}</span>
                <strong>{x.price} →</strong>
              </a>
            </li>
          ))}
          <li>
            <a href={wa(t("Hola, quiero reservar un Palco VIP.", "Hello, I would like to book a VIP box."))} data-event="whatsapp_click">
              <span>{t("Palco VIP, 10 personas", "VIP box, 10 people")}</span>
              <strong>US$10,000 →</strong>
            </a>
          </li>
        </ul>
        <p className={s.small}>{t("Imágenes de stands: ilustraciones de la organización.", "Stand images: the organiser’s illustrations.")} <a href={`${ASSETS}/brochure-${lang}.pdf`} download data-event="brochure_download">{t("Folleto de expositores (PDF)", "Exhibitor brochure (PDF)")}</a></p>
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

      <President lang={lang} />

      <section className={s.section} id="visit">
        <header className={s.center}>
          <p className={s.kicker}>{t("El destino", "The destination")}</p>
          <h2>Las Terrenas, Samaná</h2>
          <p className={s.headText}>{t("Playas abiertas, construcción de baja densidad y una comunidad internacional establecida, en la costa norte de República Dominicana.", "Open beaches, low-density building and an established international community on the Dominican Republic’s north coast.")}</p>
        </header>
        <div className={s.arrive}>
          <img src={photo("beach-sail")} alt={t("Palmeras y agua turquesa en Samaná", "Palms and turquoise water in Samaná")} loading="lazy" />
          <div>
            <h3>{t("Cómo llegar", "Getting there")}</h3>
            <p><strong>≈ 1 h</strong> {t("desde el aeropuerto El Catey (AZS)", "from El Catey airport (AZS)")}</p>
            <p><strong>≈ 2 h 30</strong> {t("desde Santo Domingo o Las Américas (SDQ)", "from Santo Domingo or Las Américas (SDQ)")}</p>
            <a className={`${s.btn} ${s.ghost}`} href={CONTACT.map} target="_blank" rel="noopener noreferrer">{t("Abrir en el mapa", "Open in maps")}</a>
          </div>
        </div>
        <div className={s.questions}>
          <Faq
            items={[
              [t("¿La entrada es gratis?", "Is entry free?"), t("Sí, para todo el público, los cinco días. La acreditación se pide en Eventbrite.", "Yes, for everyone, all five days. Accreditation is requested on Eventbrite.")],
              [t("¿Cómo se paga un stand o patrocinio?", "How do I pay for a stand or sponsorship?"), t("50 % para reservar y el resto antes del 6 de enero de 2027. El pago total anticipado tiene 10 % de descuento. Las tarifas no incluyen ITBIS (18 %).", "50% to book and the balance before January 6, 2027. Full advance payment gets 10% off. Rates exclude ITBIS (18%).")],
              [t("¿Quién organiza?", "Who organises it?"), t("FEDE Real Estate, la inmobiliaria de Las Terrenas que preside Fede Busquets.", "FEDE Real Estate, the Las Terrenas agency led by Fede Busquets.")],
              [t("¿De dónde salen las cifras?", "Where do the figures come from?"), t("Son cifras de la organización: 3,000 visitantes al día es la proyección (conservador: 2,000) y 61 países es el alcance de la convocatoria.", "They are the organiser’s figures: 3,000 visitors a day is the projection (conservative: 2,000) and 61 countries is the reach of the call.")],
            ]}
          />
        </div>
      </section>

      <section className={s.invite}>
        <Wave top />
        <h2>{t("Nos vemos en la playa.", "See you on the beach.")}</h2>
        <p>{t("¿Medio, proveedor o idea de intercambio? Escríbenos.", "Media, supplier or an exchange idea? Write to us.")}</p>
        <div className={s.centerActions}>
          <a className={`${s.btn} ${s.primary}`} {...register}>{t("Registro gratis", "Register for free")}</a>
          <a className={`${s.btn} ${s.light}`} href={wa(t("Hola, tengo una propuesta para el 2.º Festival.", "Hello, I have a proposal for the 2nd Festival."))} data-event="whatsapp_click">WhatsApp</a>
          <a className={`${s.btn} ${s.light}`} href={`mailto:${CONTACT.email}`} data-event="email_click">{CONTACT.email}</a>
        </div>
      </section>
    </>
  );
}

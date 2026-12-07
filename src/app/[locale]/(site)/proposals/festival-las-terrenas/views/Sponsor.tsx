/* eslint-disable @next/next/no-img-element */
import { CONTACT, EXPERIENCE_SPONSORSHIPS, PACKAGES, PRESS, shot, wa } from "../data";
import { ASSETS, docLang, from, photo, pick, type Lang } from "../i18n";
import Benefits from "./Benefits";
import Compare from "./Compare";
import Gallery from "./Gallery";
import Levels, { levelOption } from "./Levels";
import Lead, { Choose } from "./Lead";
import Placements from "./Placements";
import Sectors from "./Sectors";
import Share from "./Share";
import President from "./President";
import { Faq, Head, Hero, Partners, Terms } from "./ui";
import s from "./site.module.css";

export default function Sponsor({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const l = from(lang);
  const word = t("Paquete", "Package");
  const doc = docLang(lang);
  const english = lang !== "es" && lang !== "en";
  const options = [
    ...[0, 1, 2].map((i) => levelOption(lang, i)),
    ...PACKAGES.map((p) => `${word} ${p.n} (${p.price})`),
    t("Reconocimientos (US$6,000)", "Awards (US$6,000)"),
    t("Palco VIP (US$10,000)", "VIP box (US$10,000)"),
    ...EXPERIENCE_SPONSORSHIPS.map((e) => `${t("Experiencia", "Experience")}: ${l(e.name)}`),
    t("Alianza a medida", "Custom partnership"),
  ];

  return (
    <>
      <Hero
        eyebrow={t("Patrocinios 2027", "Sponsorship 2027")}
        title={t("Pon tu marca en el encuentro inmobiliario de Las Terrenas.", "Put your brand at the Las Terrenas real estate gathering.")}
        text={t("Cinco días en una playa de la península de Samaná, República Dominicana: propiedades, negocios y vida caribeña. 21 al 25 de enero de 2027.", "Five days on a beach on the Samaná peninsula, Dominican Republic: property, business and Caribbean life. January 21–25, 2027.")}
        img={shot("img_3780")}
        alt={t("Premiados en la primera edición", "Award winners at the first edition")}
      >
        <div className={s.actions}>
          <a className={`${s.btn} ${s.primary}`} href="#enquiry" data-event="sponsor_cta">{t("Pedir una propuesta", "Request a Sponsorship Proposal")}</a>
          <a className={`${s.btn} ${s.light}`} href={`${ASSETS}/prospectus-${doc}.pdf`} download data-event="prospectus_download">{t("Descargar el dossier (PDF)", "Download Sponsorship Prospectus")}</a>
        </div>
      </Hero>

      <Benefits lang={lang} proof />

      <nav className={s.jump} aria-label={t("En esta página", "On this page")}>
        {([
          ["destination", t("El destino", "Destination")],
          ["record", t("Lo ya hecho", "Track record")],
          ["sector", t("Tu sector", "Your sector")],
          ["packages", t("Paquetes y precios", "Packages and prices")],
          ["documents", t("Documentos", "Documents")],
          ["enquiry", t("Consultar", "Enquire")],
        ] as const).map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>

      <section className={s.place} id="destination">
        <img src={photo("dest-coast-town-s")} alt={t("Costa de Las Terrenas desde el aire", "The Las Terrenas coast from above")} loading="lazy" />
        <div>
          <h2>{t("Un destino que ya mira al mundo", "A destination already facing the world")}</h2>
          <p>{t("Las Terrenas combina playas abiertas, construcción de baja densidad y una comunidad internacional establecida. A una hora del aeropuerto El Catey y a unas dos horas y media de Santo Domingo.", "Las Terrenas combines open beaches, low-density building and an established international community. One hour from El Catey airport and about two and a half hours from Santo Domingo.")}</p>
          <dl className={s.market}>
            <div><dt>11.6 M</dt><dd>{t("visitantes recibió República Dominicana en 2025", "visitors to the Dominican Republic in 2025")}</dd></div>
            <div><dt>US$5,032 M</dt><dd>{t("de inversión extranjera directa en el país en 2025; el turismo captó el 26.3 %", "of foreign direct investment in the country in 2025; tourism took 26.3%")}</dd></div>
          </dl>
          <p className={s.small}>
            {t("Cifras nacionales preliminares del Banco Central, no de Samaná. Fuente:", "Preliminary national figures from the Central Bank, not for Samaná. Source:")}{" "}
            <a href="https://eldia.com.do/inversion-extranjera-directa-alcanzo-los-us5032-3-millones-al-cierre-de-2025-informa-el-banco-central/" target="_blank" rel="noopener noreferrer">El Día</a>
          </p>
        </div>
      </section>

      <section className={s.section}>
        <Head kicker={t("El festival", "The festival")} title={t("Donde las oportunidades de la región se encuentran con relaciones internacionales", "Where regional opportunity meets international business relationships")} text={t("Un encuentro inmobiliario en la playa, organizado por FEDE Real Estate: stands, conferencias, escenario y experiencias para desarrolladores, agencias, inversionistas, empresas de servicios y público. Entrada gratis.", "A real estate gathering on the beach, organised by FEDE Real Estate: stands, talks, a stage and experiences for developers, agencies, investors, service companies and the public. Free entry.")} />
      </section>

      <section className={s.section} id="record">
        <Head kicker={t("Con historia", "With a track record")} title={t("La 1.ª edición ya se celebró", "The 1st edition has taken place")} text={t("El 9 y 10 de mayo de 2026 reunió a desarrolladores, agentes, inversionistas e instituciones.", "On May 9 and 10, 2026 it brought together developers, agents, investors and institutions.")} />
        <p className={s.pressWord}>
          {t("En la prensa:", "In the press:")}
          {PRESS.map((p) => (
            <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer">{p.outlet}</a>
          ))}
        </p>
        <Gallery lang={lang} className={s.strip} pick={["img_3626", "img_4299", "img_4366", "img_4387"]} />
      </section>

      <section className={s.dark}>
        <div className={s.inner}>
          <Head kicker={t("Público y alcance", "Audience and reach")} title={t("A quién vas a encontrar", "Who you will meet")} />
          <ul className={s.facts}>
            <li><em>{t("Proyección", "Projection")}</em><strong>3,000</strong><span>{t("visitantes al día (conservador: 2,000)", "visitors a day (conservative: 2,000)")}</span></li>
            <li><em>{t("Convocatoria", "Marketing reach")}</em><strong>61</strong><span>{t("países en la convocatoria internacional", "countries in the international outreach")}</span></li>
            <li><em>{t("Programa cultural", "Cultural programme")}</em><strong>10</strong><span>{t("países invitados, 2 por día", "guest countries, 2 a day")}</span></li>
            <li><em>{t("1.ª edición", "1st edition")}</em><strong>9</strong><span>{t("medios publicaron noticias del evento", "media outlets published stories")}</span></li>
          </ul>
          <p>{t("Esperados: inversionistas y compradores, desarrolladores y agencias, profesionales (legal, finanzas, arquitectura), prensa, residentes y turistas.", "Expected: investors and buyers, developers and agencies, professionals (legal, finance, architecture), press, residents and tourists.")}</p>
          <a className={s.textLink} href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(t("Informe de la 1.ª edición", "1st edition report"))}`} data-event="email_click">{t("Pedir el informe de asistencia y difusión de la 1.ª edición →", "Request the 1st edition attendance and reach report →")}</a>
        </div>
      </section>

      <section className={s.section}>
        <Head kicker={t("Dónde se ve tu marca", "Where your brand appears")} title={t("Imagínalo en el festival", "Picture it at the festival")} text={t("Visualizaciones conceptuales. Lo incluido depende del paquete.", "Concept visuals. What is included depends on the package.")} />
        <div className={s.three}><Placements lang={lang} only={["entrance", "flags", "lounge"]} /></div>
      </section>

      <section className={s.section} id="sector">
        <Head kicker={t("Tu sector", "Your sector")} title={t("Encuentra tu lugar en el festival", "Find your place at the festival")} text={t("Elige tu tipo de empresa. Visualizaciones conceptuales, no entregables confirmados.", "Choose your kind of business. Concept visuals, not confirmed deliverables.")} />
        <Sectors lang={lang} />
      </section>

      <section className={s.section} id="levels">
        <Head kicker={t("La oferta", "The offer")} title={t("Elige tu nivel", "Choose your level")} text={t("Precios en USD, sin ITBIS (18 %).", "Prices in USD, ITBIS (18%) not included.")} />
        <Levels lang={lang} onPage />
      </section>

      <section className={s.section} id="packages">
        <Head kicker={t("En detalle", "In detail")} title={t("Los 7 paquetes, lado a lado", "All 7 packages side by side")} text={t("Beneficios tal como los publica la organización.", "Benefits as published by the organiser.")} />
        <Compare lang={lang} />
      </section>

      <section className={s.section} id="experiences">
        <Head kicker={t("Activaciones", "Brand activations")} title={t("Patrocina una experiencia completa", "Sponsor a whole experience")} text={t("Sujeto a disponibilidad y acuerdo previo. Inversión según la experiencia.", "Subject to availability and prior agreement. Investment depends on the experience.")} />
        <div className={s.faq}>
          {EXPERIENCE_SPONSORSHIPS.map((e) => (
            <details key={e.name[1]}>
              <summary>{l(e.name)}</summary>
              <p>{l(e.text)}</p>
              <Choose className={s.textLink} value={`${t("Experiencia", "Experience")}: ${l(e.name)}`} label={t("Me interesa →", "I’m interested →")} />
            </details>
          ))}
        </div>
        <div className={s.pair}>
          <div>
            <h3>{t("Reconocimientos · US$6,000", "Awards · US$6,000")}</h3>
            <p>{t("100 reconocimientos, 20 por día, a exponentes y autoridades de Las Terrenas. Con prensa, fotos y video.", "100 awards, 20 a day, for leading figures and authorities of Las Terrenas. With press, photos and video.")}</p>
          </div>
          <div>
            <h3>{t("Alianza a medida · a convenir", "Custom partnership · to be agreed")}</h3>
            <p>{t("¿Tu marca necesita algo distinto? Se diseña una participación según tus objetivos.", "Does your brand need something different? A participation is designed around your goals.")}</p>
          </div>
        </div>
      </section>

      <Partners lang={lang} />

      <President lang={lang} />

      <section className={s.section} id="documents">
        <Head kicker={t("Para decidir en equipo", "To decide as a team")} title={t("Llévalo a tu equipo", "Take it to your team")} text={t("Todo lo necesario para dirección, marketing o finanzas, sin tener que explicarlo.", "Everything management, marketing or finance need, with no explaining required.")} />
        <ul className={s.docs}>
          {([
            [`${ASSETS}/summary-${doc}.pdf`, t("Resumen ejecutivo", "Executive overview"), english ? t("2 páginas, en inglés", "2 pages, in English") : t("2 páginas", "2 pages")],
            [`${ASSETS}/prospectus-${doc}.pdf`, t("Dossier de patrocinio", "Sponsorship prospectus"), english ? t("En inglés", "In English") : t("Paquetes, precios y condiciones", "Packages, prices and conditions")],
            [`${ASSETS}/prospectus-${lang === "es" ? "en" : "es"}.pdf`, lang === "es" ? "Sponsorship prospectus (English)" : "Dossier de patrocinio (español)", lang === "es" ? "Para colegas en inglés" : "Para colegas en español"],
          ] as const).map(([to, name, hint]) => (
            <li key={to}><a href={to} target="_blank" rel="noopener" data-event="prospectus_download">{name} ↓</a><span>{hint}</span></li>
          ))}
        </ul>
        <p className={s.shareTitle}>{t("Compartir esta página", "Share this page")}</p>
        <Share lang={lang} />
      </section>

      <section className={s.section}>
        <Faq
          items={[
            [t("¿Qué incluyen todos los paquetes?", "What does every package include?"), t("Logo y página propia en la web, presencia en las redes del festival y en Google Maps.", "Logo and your own page on the website, presence on the festival’s social media and on Google Maps.")],
            [t("¿Puedo adaptar un paquete?", "Can a package be adapted?"), t("Los beneficios y acciones se ajustan según la categoría de cada marca, sujeto a acuerdo.", "Benefits and brand actions are adjusted to each brand’s category, subject to agreement.")],
            [t("¿Cuándo se celebra?", "When is the festival?"), t("Del 21 al 25 de enero de 2027 en Playa Punta Popy.", "January 21–25, 2027 at Playa Punta Popy.")],
          ]}
        />
      </section>

      <section className={s.section} id="enquiry">
        <div className={s.split}>
          <div>
            <Head kicker={t("Siguiente paso", "Next step")} title={t("Hablemos de tu marca", "Let’s talk about your brand")} text={t("Los cupos son limitados y la exclusividad por categoría se asigna por orden de confirmación.", "Sponsorships are limited and category exclusivity is assigned in order of confirmation.")} />
            <ul className={s.contactList}>
              <li><a href={wa(t("Hola, quiero información sobre patrocinar el 2.º Festival.", "Hello, I would like information about sponsoring the 2nd Festival."))} data-event="whatsapp_click">WhatsApp {CONTACT.phone}</a></li>
              <li><a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(t("Patrocinio", "Sponsorship"))}`} data-event="email_click">{CONTACT.email}</a></li>
              <li><a href={wa(t("Hola, quiero agendar una llamada sobre patrocinio.", "Hello, I would like to schedule a call about sponsorship."))} data-event="meeting_request">{t("Agendar una llamada", "Schedule a call")}</a></li>
            </ul>
            <Terms lang={lang} />
          </div>
          <Lead lang={lang} kind="sponsor" options={options} />
        </div>
      </section>

    </>
  );
}

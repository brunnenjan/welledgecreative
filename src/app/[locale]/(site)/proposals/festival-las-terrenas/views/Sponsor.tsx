/* eslint-disable @next/next/no-img-element */
import { CONTACT, EXPERIENCE_SPONSORSHIPS, PACKAGES, PRESS, shot, wa } from "../data";
import { ASSETS, from, photo, pick, type Lang } from "../i18n";
import Compare from "./Compare";
import Gallery from "./Gallery";
import Levels, { levelOption } from "./Levels";
import Lead, { Choose } from "./Lead";
import Placements from "./Placements";
import President from "./President";
import { Faq, Head, Hero, Partners, Terms } from "./ui";
import s from "./site.module.css";

export default function Sponsor({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const l = from(lang);
  const word = t("Paquete", "Package");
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
        title={t("Pon tu marca donde se decide invertir en Samaná.", "Put your brand where Samaná investment decisions are made.")}
        text={t("5 días en la playa de Las Terrenas, del 21 al 25 de enero de 2027. Tres niveles, desde US$1,000.", "5 days on the beach in Las Terrenas, January 21–25, 2027. Three levels, from US$1,000.")}
        img={shot("img_4217")}
        alt={t("Conferencia en la primera edición", "A talk at the first edition")}
      >
        <div className={s.actions}>
          <a className={`${s.btn} ${s.primary}`} href="#enquiry" data-event="sponsor_cta">{t("Pedir una propuesta", "Request a Sponsorship Proposal")}</a>
          <a className={`${s.btn} ${s.light}`} href={`${ASSETS}/prospectus-${lang}.pdf`} download data-event="prospectus_download">{t("Descargar el dossier (PDF)", "Download Sponsorship Prospectus")}</a>
        </div>
      </Hero>

      <section className={s.section}>
        <Head kicker={t("La oportunidad", "The opportunity")} title={t("Cinco días de presencia ante un público que invierte, construye y vive el destino", "Five days in front of people who invest in, build and live the destination")} text={t("Un encuentro inmobiliario internacional en la playa, con entrada gratis, escenario, conferencias, stands y experiencias.", "An international real estate gathering on the beach, with free entry, a stage, talks, stands and experiences.")} />
      </section>

      <section className={s.dark}>
        <div className={s.inner}>
          <Head kicker={t("Público y alcance", "Audience and reach")} title={t("A quién vas a encontrar", "Who you will meet")} />
          <ul className={s.facts}>
            <li><em>{t("Proyección", "Projection")}</em><strong>3,000</strong><span>{t("visitantes al día (conservador: 2,000)", "visitors a day (conservative: 2,000)")}</span></li>
            <li><em>{t("Convocatoria", "Marketing reach")}</em><strong>61</strong><span>{t("países en la convocatoria internacional", "countries in the international call")}</span></li>
            <li><em>{t("Programa cultural", "Cultural programme")}</em><strong>10</strong><span>{t("países invitados, 2 por día", "guest countries, 2 a day")}</span></li>
            <li><em>{t("1.ª edición", "1st edition")}</em><strong>9</strong><span>{t("medios publicaron noticias del evento", "media outlets published stories")}</span></li>
          </ul>
          <p>{t("Esperados: inversionistas y compradores, desarrolladores y agencias, profesionales (legal, finanzas, arquitectura), prensa, residentes y turistas.", "Expected: investors and buyers, developers and agencies, professionals (legal, finance, architecture), press, residents and tourists.")}</p>
          <a className={s.textLink} href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(t("Informe de la 1.ª edición", "1st edition report"))}`} data-event="email_click">{t("Pedir el informe de asistencia y difusión de la 1.ª edición →", "Request the 1st edition attendance and reach report →")}</a>
        </div>
      </section>

      <section className={s.place}>
        <img src={photo("hero-aerea-1-1600")} alt={t("Costa de Las Terrenas desde el aire", "The Las Terrenas coast from above")} loading="lazy" />
        <div>
          <h2>{t("Por qué Las Terrenas", "Why Las Terrenas")}</h2>
          <p>{t("Playas abiertas, construcción de baja densidad y una comunidad internacional establecida, en la península de Samaná.", "Open beaches, low-density building and an established international community on the Samaná peninsula.")}</p>
          <p>{t("A una hora del aeropuerto El Catey y a unas dos horas y media de Santo Domingo.", "One hour from El Catey airport and about two and a half hours from Santo Domingo.")}</p>
        </div>
      </section>

      <section className={s.section}>
        <Head kicker={t("Para tu empresa", "For your company")} title={t("Lo que un patrocinio puede hacer por ti", "What a sponsorship can do for you")} />
        <ul className={s.value}>
          {([
            [t("Visibilidad estratégica", "Strategic visibility"), t("Entrada, escenario, pantallas, playa y canales digitales.", "Entrance, stage, screens, beach and digital channels.")],
            [t("Conversaciones directas", "Direct conversations"), t("Stands y encuentros con compradores e inversionistas.", "Stands and meetings with buyers and investors.")],
            [t("Autoridad", "Authority"), t("Presentaciones y conferencias, según el nivel.", "Stage slots and talks, depending on the level.")],
            [t("Relaciones", "Relationships"), t("Pases, palco y atención a tus clientes.", "Passes, box seats and client hospitality.")],
          ] as const).map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}
        </ul>
        <p className={s.small}>{t("El festival no garantiza ventas, contactos ni alcance.", "The festival does not guarantee sales, leads or reach.")}</p>
      </section>

      <section className={s.section}>
        <Head kicker={t("Dónde se ve tu marca", "Where your brand appears")} title={t("Imagínalo en el festival", "Picture it at the festival")} text={t("Visualizaciones conceptuales. No son entregables confirmados: lo incluido depende del paquete.", "Concept visuals. They are not confirmed deliverables: what is included depends on the package.")} />
        <div className={s.showcase}><Placements lang={lang} limit={5} /></div>
      </section>

      <section className={s.section} id="levels">
        <Head kicker={t("La oferta", "The offer")} title={t("Elige tu nivel", "Choose your level")} text={t("Precios en USD, sin ITBIS (18 %).", "Prices in USD, ITBIS (18%) not included.")} />
        <Levels lang={lang} onPage />
      </section>

      <section className={s.section} id="packages">
        <Head kicker={t("En detalle", "In detail")} title={t("Los 7 paquetes, lado a lado", "All 7 packages side by side")} text={t("Beneficios tal como están publicados.", "Benefits exactly as published.")} />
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

      <section className={s.section}>
        <Head kicker={t("Con historia", "With a track record")} title={t("La 1.ª edición ya se celebró", "The 1st edition has taken place")} text={t("El 9 y 10 de mayo de 2026 reunió a desarrolladores, agentes, inversionistas e instituciones.", "On May 9 and 10, 2026 it brought together developers, agents, investors and institutions.")} />
        <p className={s.pressWord}>
          {t("En la prensa:", "In the press:")}
          {PRESS.map((p) => (
            <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer">{p.outlet}</a>
          ))}
        </p>
        <Gallery lang={lang} className={s.strip} pick={["img_4313", "img_4116", "img_4075", "img_4163"]} />
      </section>

      <Partners lang={lang} />

      <President lang={lang} />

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

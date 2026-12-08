/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import { BASE_BENEFITS, CONTACT, MATRIX, OTHER_SPACES, PACKAGES, LEVELS, PARTNERS, PRESS, STANDS, TERMS, shot } from "../data";
import { ASSETS, from, photo, pick, type Lang } from "../i18n";
import s from "./doc.module.css";

/** The print layouts. The PDFs offered for download are printed from these three pages. */
export default function Documents({ lang, kind }: { lang: Lang; kind: "prospectus" | "brochure" | "summary" }) {
  const t = pick(lang);
  const l = from(lang);
  const draft = (
    <>
      {t("Borrador para aprobación de la organización", "Draft for organiser approval")}
      <img className={s.agency} src="/proposals/festival-las-terrenas/welledge.webp" alt="Well Edge Creative" />
    </>
  );
  const when = t("21 al 25 de enero de 2027 · Playa Punta Popy, Las Terrenas", "January 21–25, 2027 · Playa Punta Popy, Las Terrenas");

  const sheet = (title: string, body: ReactNode, opts: { tone?: string; img?: string } = {}) => (
    <section className={`${s.sheet} ${opts.tone ?? ""} ${opts.img ? s.withPhoto : ""}`} key={title}>
      <h2>{title}</h2>
      <div className={s.body}>{body}</div>
      <footer><span>{draft}</span><span>{CONTACT.email}</span></footer>
      {opts.img && <img className={s.side} src={photo(opts.img)} alt="" />}
    </section>
  );

  const cover = (title: string, img: string) => (
    <section className={`${s.sheet} ${s.cover}`} key="cover">
      <div>
        <img className={s.logo} src={`${ASSETS}/logo3.svg`} alt="" />
        <h1>{title}</h1>
        <p>{when}</p>
        <p className={s.small}>{draft}</p>
      </div>
      <img className={s.coverPhoto} src={photo(img)} alt="" />
    </section>
  );

  const audience = (
    <>
      <ul className={s.facts}>
        <li><strong>3,000</strong><span>{t("visitantes al día, proyección (conservador: 2,000)", "visitors a day, projected (conservative: 2,000)")}</span></li>
        <li><strong>61</strong><span>{t("países en la convocatoria internacional", "countries in the international call")}</span></li>
        <li><strong>10</strong><span>{t("países invitados al programa cultural", "guest countries in the cultural programme")}</span></li>
        <li><strong>60</strong><span>{t("horas de actividades en 5 días", "hours of activities over 5 days")}</span></li>
      </ul>
      <p>{t("Inversionistas y compradores, desarrolladores y agencias, profesionales, prensa, residentes y turistas.", "Investors and buyers, developers and agencies, professionals, press, residents and tourists.")}</p>
    </>
  );

  const contact = (
    <div className={s.contact}>
      <p>Fede Busquets · WhatsApp {CONTACT.phone}</p>
      <p>Digna Pimentel · WhatsApp {CONTACT.phone2}</p>
      <p>{CONTACT.email}</p>
      <p>festivaldelasterrenas.com</p>
    </div>
  );

  const terms = <ul className={s.cols} style={{ paddingLeft: "5mm" }}>{TERMS.map((x) => <li key={x[1]}>{l(x)}</li>)}</ul>;

  const summary = [
    <section className={`${s.sheet} ${s.withPhoto} ${s.one}`} key="one">
      <img className={s.logoSmall} src={`${ASSETS}/logo3.svg`} alt="" />
      <div className={s.body}>
        <p className={s.big}>{t("Pon tu marca en el encuentro inmobiliario de Las Terrenas.", "Put your brand at the Las Terrenas real estate gathering.")}</p>
        <p>{when}. {t("Entrada general gratis.", "Free general entry.")}</p>
        <ul className={s.lines}>
          <li>{t("3,000 visitantes al día, proyección (conservador: 2,000)", "3,000 visitors a day, projected (conservative: 2,000)")}</li>
          <li>{t("Convocatoria internacional en 61 países", "International call across 61 countries")}</li>
          <li>{t("1.ª edición en mayo de 2026, 9 medios publicaron noticias", "1st edition in May 2026, 9 media outlets published stories")}</li>
          <li>{t("Inversionistas, compradores, desarrolladores, profesionales y residentes", "Investors, buyers, developers, professionals and residents")}</li>
        </ul>
      </div>
      <footer><span>{draft}</span><span>{CONTACT.email}</span></footer>
      <img className={s.side} src={photo("beach-sail-s")} alt="" />
    </section>,
    sheet(
      t("Tres formas de participar", "Three ways to take part"),
      <>
        <div className={s.cards}>
          {LEVELS.map((x) => <div key={x.id}>{l(x.name)}<strong>{x.range}</strong>{l(x.promise)}<ul>{x.points.map((p) => <li key={p[1]}>{l(p)}</li>)}</ul></div>)}
        </div>
        <p className={s.small}>{t("USD, sin ITBIS (18 %). Niveles y nombres propuestos sobre los 7 paquetes publicados. Cupos sujetos a disponibilidad.", "USD, excluding ITBIS (18%). Proposed levels and names over the 7 published packages. Subject to availability.")}</p>
        <h3>{t("Siguiente paso: una conversación corta sobre tu objetivo.", "Next step: a short conversation about your goal.")}</h3>
        {contact}
      </>,
      { tone: s.sand },
    ),
  ];

  const pages =
    kind === "summary"
      ? summary
      : kind === "prospectus"
      ? [
          cover(t("Dossier de patrocinio", "Sponsorship prospectus"), "hero-aerea-1-1600"),
          sheet(t("La oportunidad", "The opportunity"), <ul className={s.lines}><li>{t("Visibilidad en entrada, escenario, pantallas y playa", "Visibility at the entrance, stage, screens and beach")}</li><li>{t("Contacto directo con compradores e inversionistas", "Direct contact with buyers and investors")}</li><li>{t("Contenido, medios y redes", "Content, media and social")}</li><li>{t("Relaciones con desarrolladores e instituciones", "Relationships with developers and institutions")}</li></ul>, { img: "ed1-img_4075-1600", tone: s.sand }),
          sheet("Las Terrenas, Samaná", <p className={s.big}>{t("Playas abiertas, construcción de baja densidad y una comunidad internacional establecida. A unas 2 h 30 de Santo Domingo y 1 h del aeropuerto El Catey.", "Open beaches, low-density building and an established international community. About 2 h 30 from Santo Domingo and 1 h from El Catey airport.")}</p>, { img: "beach-bay-s" }),
          sheet(t("La visión del festival", "The festival’s vision"), <><p className={s.big}>{t("Donde la inversión se encuentra con el paraíso.", "Where real estate meets paradise.")}</p><p>{t("Cinco días de propiedades internacionales, negocios, cultura y vida caribeña frente al mar, con entrada general gratis.", "Five days of international property, business, culture and Caribbean life by the sea, with free general admission.")}</p></>, { img: "ed1-img_4313-1600" }),
          sheet(t("Primera edición, mayo 2026", "Previous edition, May 2026"), <><p>{t("9 y 10 de mayo: desarrolladores, agentes, inversionistas e instituciones, con conferencias, paneles, entrevistas y reconocimientos. 9 medios publicaron noticias.", "May 9 and 10: developers, agents, investors and institutions, with talks, panels, interviews and awards. 9 media outlets published stories.")}</p><ul className={s.lines}>{PRESS.slice(2).map((p) => <li key={p.url}>{p.outlet} · {l(p.date)}</li>)}</ul></>, { img: "ed1-img_3780-1600", tone: s.sand }),
          sheet(t("La primera edición en imágenes", "The first edition in pictures"), <div className={s.photos}>{["img_3626", "img_4299", "img_3485", "img_4075", "img_4387", "img_4313"].map((id) => <img key={id} src={shot(id)} alt="" />)}</div>),
          sheet(t("La edición 2027", "The 2027 edition"), <><p className={s.big}>{when}</p><ul className={s.lines}><li>{t("5 días y 60 horas de actividades, entrada general gratis", "5 days and 60 hours of activities, free general entry")}</li><li>{t("Stands inmobiliarios, conferencias, escenario y VIP Lounge", "Property stands, talks, stage and VIP lounge")}</li><li>{t("Música, gastronomía, deporte de playa y 10 países invitados", "Music, food, beach sport and 10 guest countries")}</li></ul></>, { img: "ed1-img_4053-1600" }),
          sheet(t("Público esperado en 2027", "Expected audience in 2027"), audience, { tone: s.deep }),
          sheet(t("Marketing y medios", "Marketing and media reach"), <><p>{t("Canales del festival y convocatoria en 61 países. Todos los paquetes incluyen:", "Festival channels and a call across 61 countries. Every package includes:")}</p><ul className={s.chips}>{["Web", "Instagram", "Facebook", "TikTok", "YouTube", "WhatsApp", "Google Maps", t("Escenario", "Stage"), t("Pantallas", "Screens")].map((x) => <li key={x}>{x}</li>)}</ul><ul className={s.lines}>{BASE_BENEFITS.map((x) => <li key={x[1]}>{l(x)}</li>)}</ul></>, { img: "ed1-img_4217-1600" }),
          sheet(t("Alianzas con nombre propio", "Named partnerships"), <><p>{t("Categorías propuestas, sujetas a aprobación y disponibilidad. Los beneficios se definen con cada empresa.", "Proposed categories, subject to approval and availability. Benefits are defined with each company.")}</p><ul className={s.chips}>{t("Financiero|Inmobiliario|Movilidad|Hospitalidad|Tecnología|Conectividad|Escenario principal|Experiencia VIP|Familia|Turismo|Sostenibilidad|Construcción y desarrollo", "Financial|Real estate|Mobility|Hospitality|Technology|Connectivity|Main stage|VIP experience|Family|Tourism|Sustainability|Construction and development").split("|").map((x) => <li key={x}>{x}</li>)}</ul></>, { tone: s.sand }),
          sheet(t("Tu marca en el festival", "Your brand at the festival"), <><p>{t("Conceptos ilustrativos de ubicación, no son fotos de una instalación real.", "Illustrative placement concepts, not photos of a real installation.")}</p><div className={s.visuals}>{["stage", "flags", "lounge", "entrance", "gate"].map((name) => <img key={name} src={`${ASSETS}/mock-${name}-doc.jpg`} alt="" />)}</div></>, { tone: s.sand }),
          sheet(
            t("Comparación de paquetes", "Package comparison"),
            <>
              <table>
                <thead>
                  <tr>
                    <th />
                    {PACKAGES.map((p) => <th key={p.n}>{p.n}. {l(p.name)}<br />{p.price}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {MATRIX.map((row) => (
                    <tr key={row.label[1]}>
                      <th>{l(row.label)}</th>
                      {row.cells.map((c, i) => <td key={i}>{typeof c === "string" ? c : l(c)}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className={s.small}>{t("– = no listado en la web actual. USD, sin ITBIS (18 %). Nombres propuestos.", "– = not listed on the current website. USD, excluding ITBIS (18%). Proposed names.")}</p>
            </>,
            { tone: s.matrix },
          ),
          sheet(t("Alianzas a medida", "Custom partnerships"), <><div className={s.cards}><div>{t("Reconocimientos", "Awards")}<strong>US$6,000</strong>{t("Patrocinio de reconocimientos.", "Awards sponsorship.")}</div><div>{t("Palco VIP", "VIP box")}<strong>US$10,000</strong>{t("Para 10 personas.", "For 10 people.")}</div><div>{t("A medida", "Tailored")}<strong>{t("A convenir", "To be agreed")}</strong>{t("Según tus objetivos.", "Built around your goals.")}</div></div><h3>{t("Experiencias que puedes patrocinar", "Experiences you can sponsor")}</h3><ul className={s.chips}>{t("Carrera|Voleibol|Deportes acuáticos|Miss Festival|VIP Lounge|Área infantil|Food court|Vehículos|Escenario|Área inmobiliaria", "Race|Volleyball|Water sports|Miss Festival|VIP Lounge|Kids’ area|Food court|Vehicles|Stage|Real estate area").split("|").map((x) => <li key={x}>{x}</li>)}</ul><p>{t("Nos acompañan: ", "Already on board: ")}{PARTNERS.map((p) => p.name).join(", ")}.</p></>, { tone: s.sand }),
          sheet(t("Fundador y equipo", "Founder and team"), <div className={s.founder}><p className={s.big}>{t("Fede Busquets preside FEDE Real Estate, la inmobiliaria de Las Terrenas que organiza el festival.", "Fede Busquets leads FEDE Real Estate, the Las Terrenas agency that organises the festival.")}</p><p>{t("Contacto del equipo: Fede Busquets y Digna Pimentel.", "Team contacts: Fede Busquets and Digna Pimentel.")}</p><img className={s.fede} src={`${ASSETS}/fede.webp`} alt="Fede Busquets" /></div>),
          sheet(t("Siguiente paso: hablemos.", "Next step: let’s talk."), <><ol><li>{t("Escríbenos con tu objetivo.", "Write to us with your goal.")}</li><li>{t("Conversamos y recibes una propuesta escrita.", "We talk and you receive a written proposal.")}</li><li>{t("Con el 50 % queda reservado.", "A 50% deposit books it.")}</li></ol>{contact}<h3>{t("Condiciones", "Terms")}</h3>{terms}</>, { tone: s.deep }),
        ]
      : [
          cover(t("Folleto de expositores", "Exhibitor brochure"), "hero-punta-popy-1600"),
          sheet(t("Por qué exponer", "Why exhibit"), <ul className={s.lines}><li>{t("Compradores e inversionistas nacionales e internacionales", "Local and international buyers and investors")}</li><li>{t("Presentaciones, preventas y open house", "Presentations, pre-sales and open house")}</li><li>{t("Stands frente al mar, 5 días", "Seafront stands, 5 days")}</li></ul>, { img: "ed1-img_4357-1600" }),
          sheet(t("Stands y precios", "Stand types and pricing"), <><table className={s.prices}><tbody>{STANDS.map((x) => <tr key={x.id}><th>{x.name}</th><td>{x.area}</td><td>{x.price}</td><td>{l(x.text)}</td></tr>)}{OTHER_SPACES.map((x) => <tr key={x.name[1]}><th>{l(x.name)}</th><td>–</td><td>{x.price}</td><td>{l(x.text)}</td></tr>)}</tbody></table><p className={s.small}>{t("Stands montados: panelería impresa, cenefa, counter, silla alta, tomacorriente y luces. Sin ITBIS (18 %).", "Built stands: printed panels, fascia, counter, high chair, power and lights. Excluding ITBIS (18%).")}</p></>),
          sheet(t("Plano", "Floor plan"), <div className={s.placeholder}>{t("Plano por entregar por la organización.", "Floor plan to be supplied by the organiser.")}</div>, { tone: s.sand }),
          sheet(t("Público esperado en 2027", "Expected audience in 2027"), audience, { tone: s.deep }),
          sheet(t("Cómo reservar", "Booking process"), <><ol className={s.big}><li>{t("Elige tu espacio y escríbenos.", "Choose your space and write to us.")}</li><li>{t("Confirmamos disponibilidad y enviamos las instrucciones de pago.", "We confirm availability and send payment instructions.")}</li><li>{t("Con el 50 % queda reservado.", "A 50% deposit books it.")}</li></ol><h3>{t("Condiciones", "Terms")}</h3>{terms}</>, { tone: s.sand }),
          sheet(t("Reserva tu lugar frente al mar.", "Book your place by the sea."), contact, { img: "hero-punta-popy-1600", tone: s.deep }),
        ];

  return <main className={s.doc}>{pages}</main>;
}

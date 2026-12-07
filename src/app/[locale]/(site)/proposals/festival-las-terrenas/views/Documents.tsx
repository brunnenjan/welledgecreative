/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import { BASE_BENEFITS, CONTACT, MATRIX, OTHER_SPACES, PACKAGES, PARTNERS, PRESS, STANDS, TERMS } from "../data";
import { ASSETS, from, photo, pick, type Lang } from "../i18n";
import Placements from "./Placements";
import s from "./doc.module.css";

/** The print layouts. The PDFs offered for download are printed from these two pages. */
export default function Documents({ lang, kind }: { lang: Lang; kind: "prospectus" | "brochure" }) {
  const t = pick(lang);
  const l = from(lang);
  const draft = t("Borrador para aprobación de la organización · Well Edge Creative", "Draft for organiser approval · Well Edge Creative");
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
        <img className={s.logo} src={`${ASSETS}/logo.webp`} alt="" />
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

  const pages =
    kind === "prospectus"
      ? [
          cover(t("Dossier de patrocinio", "Sponsorship prospectus"), "beach-bay"),
          sheet(t("El festival", "The festival"), <><p className={s.big}>{t("Donde la inversión se encuentra con el paraíso.", "Where real estate meets paradise.")}</p><p>{t("Cinco días de propiedades internacionales, negocios, cultura y vida caribeña frente al mar, con entrada general gratis.", "Five days of international property, business, culture and Caribbean life by the sea, with free general admission.")}</p></>, { img: "hero-img_4313-1600" }),
          sheet(t("La oportunidad comercial", "The commercial opportunity"), <ul className={s.lines}><li>{t("Visibilidad en entrada, escenario, pantallas y playa", "Visibility at the entrance, stage, screens and beach")}</li><li>{t("Contacto directo con compradores e inversionistas", "Direct contact with buyers and investors")}</li><li>{t("Contenido, medios y redes", "Content, media and social")}</li><li>{t("Relaciones con desarrolladores e instituciones", "Relationships with developers and institutions")}</li></ul>, { img: "hero-img_4075-1600", tone: s.sand }),
          sheet("Las Terrenas, Samaná", <p className={s.big}>{t("Playas abiertas, construcción de baja densidad y una comunidad internacional establecida. A unas 2 h 30 de Santo Domingo y 1 h del aeropuerto El Catey.", "Open beaches, low-density building and an established international community. About 2 h 30 from Santo Domingo and 1 h from El Catey airport.")}</p>, { img: "beach-sail" }),
          sheet(t("Primera edición, mayo 2026", "Previous edition, May 2026"), <><p>{t("9 y 10 de mayo: desarrolladores, agentes, inversionistas e instituciones, con conferencias, paneles, entrevistas y reconocimientos. 9 medios publicaron noticias.", "May 9 and 10: developers, agents, investors and institutions, with talks, panels, interviews and awards. 9 media outlets published stories.")}</p><ul className={s.lines}>{PRESS.slice(2).map((p) => <li key={p.url}>{p.outlet} · {l(p.date)}</li>)}</ul></>, { img: "hero-img_3780-1600", tone: s.sand }),
          sheet(t("Público esperado en 2027", "Expected audience in 2027"), audience, { tone: s.deep }),
          sheet(t("Marketing y medios", "Marketing and media reach"), <><p>{t("Canales del festival y convocatoria en 61 países. Todos los paquetes incluyen:", "Festival channels and a call across 61 countries. Every package includes:")}</p><ul className={s.chips}>{["Web", "Instagram", "Facebook", "TikTok", "YouTube", "WhatsApp", "Google Maps", t("Escenario", "Stage"), t("Pantallas", "Screens")].map((x) => <li key={x}>{x}</li>)}</ul><ul className={s.lines}>{BASE_BENEFITS.map((x) => <li key={x[1]}>{l(x)}</li>)}</ul></>, { img: "hero-img_4366-1600" }),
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
          sheet(t("Tu marca en el festival", "Your brand at the festival"), <><p>{t("Conceptos ilustrativos de ubicación, no son fotos de una instalación real.", "Illustrative placement concepts, not photos of a real installation.")}</p><div className={s.placements}><Placements lang={lang} /></div></>, { tone: s.sand }),
          sheet(t("Alianzas a medida", "Custom partnerships"), <><div className={s.cards}><div>{t("Reconocimientos", "Awards")}<strong>US$6,000</strong>{t("Patrocinio de reconocimientos.", "Awards sponsorship.")}</div><div>{t("Palco VIP", "VIP box")}<strong>US$10,000</strong>{t("Para 10 personas.", "For 10 people.")}</div><div>{t("A medida", "Tailored")}<strong>{t("A convenir", "To be agreed")}</strong>{t("Según tus objetivos.", "Built around your goals.")}</div></div><h3>{t("Experiencias que puedes patrocinar", "Experiences you can sponsor")}</h3><ul className={s.chips}>{t("Carrera|Voleibol|Deportes acuáticos|Miss Festival|VIP Lounge|Área infantil|Food court|Vehículos|Escenario|Área inmobiliaria", "Race|Volleyball|Water sports|Miss Festival|VIP Lounge|Kids’ area|Food court|Vehicles|Stage|Real estate area").split("|").map((x) => <li key={x}>{x}</li>)}</ul><p>{t("Nos acompañan: ", "Already on board: ")}{PARTNERS.map((p) => p.name).join(", ")}.</p></>, { tone: s.sand }),
          sheet(t("Hablemos de tu marca.", "Let’s talk about your brand."), <><img className={s.fede} src={`${ASSETS}/fede.webp`} alt="Fede Busquets" />{contact}<h3>{t("Condiciones", "Terms")}</h3>{terms}</>, { tone: s.deep }),
        ]
      : [
          cover(t("Folleto de expositores", "Exhibitor brochure"), "stand-4-900"),
          sheet(t("Por qué exponer", "Why exhibit"), <ul className={s.lines}><li>{t("Compradores e inversionistas nacionales e internacionales", "Local and international buyers and investors")}</li><li>{t("Presentaciones, preventas y open house", "Presentations, pre-sales and open house")}</li><li>{t("Stands frente al mar, 5 días", "Seafront stands, 5 days")}</li></ul>, { img: "ed1-img_4116-1600" }),
          sheet(t("Stands y precios", "Stand types and pricing"), <><table className={s.prices}><tbody>{STANDS.map((x) => <tr key={x.id}><th>{x.name}</th><td>{x.area}</td><td>{x.price}</td><td>{l(x.text)}</td></tr>)}{OTHER_SPACES.map((x) => <tr key={x.name[1]}><th>{l(x.name)}</th><td>–</td><td>{x.price}</td><td>{l(x.text)}</td></tr>)}</tbody></table><p className={s.small}>{t("Stands montados: panelería impresa, cenefa, counter, silla alta, tomacorriente y luces. Sin ITBIS (18 %).", "Built stands: printed panels, fascia, counter, high chair, power and lights. Excluding ITBIS (18%).")}</p></>),
          sheet(t("Plano", "Floor plan"), <div className={s.placeholder}>{t("Plano por entregar por la organización.", "Floor plan to be supplied by the organiser.")}</div>, { tone: s.sand }),
          sheet(t("Público esperado en 2027", "Expected audience in 2027"), audience, { tone: s.deep }),
          sheet(t("Cómo reservar", "Booking process"), <><ol className={s.big}><li>{t("Elige tu espacio y escríbenos.", "Choose your space and write to us.")}</li><li>{t("Confirmamos disponibilidad y enviamos las instrucciones de pago.", "We confirm availability and send payment instructions.")}</li><li>{t("Con el 50 % queda reservado.", "A 50% deposit books it.")}</li></ol><h3>{t("Condiciones", "Terms")}</h3>{terms}</>, { tone: s.sand }),
          sheet(t("Reserva tu lugar frente al mar.", "Book your place by the sea."), contact, { img: "beach-sail", tone: s.deep }),
        ];

  return <main className={s.doc}>{pages}</main>;
}

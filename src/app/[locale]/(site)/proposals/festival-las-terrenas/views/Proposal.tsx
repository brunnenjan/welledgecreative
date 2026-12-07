/* eslint-disable @next/next/no-img-element */
import { ASSETS, href, pick, site, type Lang } from "../i18n";
import DesktopFrame from "../../blue-osa/phase-1/DesktopFrame";
import s from "./proposal.module.css";

const MAIL = "jan@welledgecreative.com";

export default function Proposal({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const other: Lang = lang === "es" ? "en" : "es";

  const findings: [string, string, string][] = [
    [t("Tres públicos en una sola página", "Three audiences on one page"), t("Siete grupos en el menú y una portada de unos 10,900 px en el celular.", "Seven menu groups and a home page about 10,900 px long on a phone."), t("Un camino propio para visitar, exponer y patrocinar.", "A journey of its own to visit, exhibit and sponsor.")],
    [t("La primera pantalla no orienta", "The first screen does not guide"), t("En el celular no dice que la entrada es gratis. Un mismo botón de WhatsApp para todos.", "On a phone it does not say entry is free. One WhatsApp button for everyone."), t("Fecha, lugar, entrada gratis y botones por público.", "Date, place, free entry and buttons by audience.")],
    [t("Vender patrocinios cuesta", "Sponsorship is hard to buy"), t("Siete listas largas sin comparación, sin dossier descargable, cada botón abre WhatsApp.", "Seven long lists with no comparison, no prospectus to download, every button opens WhatsApp."), t("Tabla comparativa, dossier en PDF y formulario corto.", "Comparison table, PDF prospectus and short form.")],
    [t("Una fecha vencida", "A date that has passed"), t("Todavía se recomienda confirmar antes del 30 de noviembre de 2026.", "The site still recommends confirming before November 30, 2026."), t("Solo plazos vigentes.", "Current deadlines only.")],
    [t("Promesa sin cumplir a patrocinadores", "A promise to sponsors not yet kept"), t("Cada paquete promete una página con foto y perfil. Las cinco actuales no muestran perfil.", "Every package promises a page with photo and profile. The five current ones show no profile."), t("Completarlas antes de vender más.", "Complete them before selling more.")],
    [t("Paquete 4 poco claro", "Package 4 is unclear"), t("A US$12,000 no menciona entrevista, fotos, nota de prensa ni pases, que sí tiene el de US$3,000.", "At US$12,000 it lists no interview, photos, press release or passes, which the US$3,000 package has."), t("Visible en la comparación. Por confirmar.", "Visible in the comparison. To be confirmed.")],
    [t("Registro largo", "A long registration"), t("El formulario de visitantes tiene hasta 18 preguntas.", "The visitor form has up to 18 questions."), t("Primero Eventbrite, el formulario completo como opción.", "Eventbrite first, the full form as an option.")],
    [t("Detalles que restan confianza", "Details that cost trust"), t("El video de campaña no se encuentra, un título dice “Stands food stands” y el logo tiene bordes sucios.", "The campaign video is not found, a heading reads “Stands food stands” and the logo has rough edges."), t("Corregido en el borrador.", "Fixed in the draft.")],
  ];

  const journeys: [string, string[], string][] = [
    [t("Visitante", "Visitor"), [t("Anuncio o publicación", "Ad or post"), t("Página Visítanos", "Visit page"), t("Programa y cómo llegar", "Programme and travel")], t("Registro gratis", "Free registration")],
    [t("Expositor", "Exhibitor"), [t("Correo o referido", "Email or referral"), t("Página Expón", "Exhibit page"), t("Comparar y elegir stand", "Compare and choose a stand")], t("Consulta de stand", "Stand enquiry")],
    [t("Patrocinador", "Sponsor"), [t("Contacto directo del equipo", "Direct outreach by the team"), t("Página Patrocina", "Sponsor page"), t("Comparar paquetes, dossier", "Compare packages, prospectus")], t("Propuesta o llamada", "Proposal or call")],
  ];

  const events: [string, string][] = [
    ["sponsor_cta", t("Clic en patrocinar", "Sponsorship button click")],
    ["prospectus_download", t("Descarga del dossier", "Prospectus download")],
    ["sponsor_enquiry", t("Consulta de patrocinio", "Sponsorship enquiry")],
    ["meeting_request", t("Llamada solicitada o agendada", "Call requested or booked")],
    ["exhibit_enquiry", t("Consulta de expositor", "Exhibitor enquiry")],
    ["stand_reserved", t("Stand reservado (lo marca el equipo)", "Stand reserved (marked by the team)")],
    ["register_cta", t("Registro de visitante", "Visitor registration")],
    ["whatsapp_click · email_click", t("Contacto directo", "Direct contact")],
  ];

  const stages = t("Nueva|Contactada|Calificada|Reunión agendada|Propuesta enviada|Negociación|Confirmada|Pago pendiente|Pagada|Perdida", "New|Contacted|Qualified|Meeting scheduled|Proposal sent|Negotiation|Confirmed|Payment pending|Paid|Lost").split("|");

  return (
    <main className={s.page}>
      <header className={s.top}>
        <span>Well Edge Creative</span>
        <nav>
          <a href={href(other)} hrefLang={other} lang={other}>{other === "es" ? "Español" : "English"}</a>
          <a className={s.topButton} href={site(lang)}>{t("Ver la nueva web", "View the new website")}</a>
        </nav>
      </header>

      <section className={s.hero}>
        <div>
          <p className={s.kicker}>{t("Propuesta para el 2.º Festival Internacional Inmobiliario de Las Terrenas", "A proposal for the 2nd Las Terrenas International Real Estate Festival")}</p>
          <h1>{t("Patrocinadores ahora. Visitantes después.", "Sponsors now. Visitors next.")}</h1>
          <p className={s.lead}>{t("Una web nueva con dos objetivos claros: vender el patrocinio en tres niveles fáciles de entender y llenar la playa de visitantes. Ya está construida, ábranla.", "A new website with two clear goals: sell sponsorship as three easy levels and fill the beach with visitors. It is already built, open it.")}</p>
          <a className={s.button} href={site(lang)}>{t("Abrir la nueva web →", "Open the new website →")}</a>
        </div>
        <div className={s.heroLogo}>
          <img src={`${ASSETS}/logo.webp`} alt={t("Logo del festival", "Festival logo")} width={1321} height={917} />
        </div>
      </section>

      <section className={s.live} id="web">
        <p className={s.liveTitle}>{t("La nueva web, en vivo: desplácense y hagan clic aquí mismo", "The new website, live: scroll and click right here")}</p>
        <div className={s.devices}>
          <div className={s.window}>
            <div className={s.windowBar}>
              <i /><i /><i />
              <a href={site(lang)} target="_blank" rel="noopener">{t("Abrir en pantalla completa ↗", "Open full screen ↗")}</a>
            </div>
            <DesktopFrame src={site(lang)} title={t("La nueva web en computadora", "The new website on desktop")} className={s.screen} />
          </div>
          <div className={s.phone}>
            <div className={s.phoneScreen}>
              <iframe src={site(lang)} title={t("La nueva web en el celular", "The new website on a phone")} loading="lazy" />
            </div>
            <a href={site(lang)} target="_blank" rel="noopener">{t("Vista celular ↗", "Phone view ↗")}</a>
          </div>
        </div>
        <ul className={s.shots}>
          {([
            ["sponsor", t("Patrocinio", "Sponsorship")],
            ["visit", t("Visitantes", "Visitors")],
            ["exhibit", t("Expositores", "Exhibitors")],
          ] as const).map(([page, name]) => (
            <li key={page}>
              <a href={site(lang, page)}>
                <img src={`${ASSETS}/web2-${page}-${lang}.webp`} alt="" width={2880} height={1800} loading="lazy" />
                <strong>{name} →</strong>
              </a>
            </li>
          ))}
        </ul>
        <p className={s.downloads}>
          <a href={`${ASSETS}/prospectus-${lang}.pdf`}>{t("Dossier de patrocinio (PDF)", "Sponsorship prospectus (PDF)")}</a>
          <a href={`${ASSETS}/brochure-${lang}.pdf`}>{t("Folleto de expositores (PDF)", "Exhibitor brochure (PDF)")}</a>
          <a href={href(lang, "identity")}>{t("Sistema de marca", "Brand system")}</a>
        </p>
      </section>

      <section className={s.compare}>
        <div>
          <p className={s.kicker}>{t("Antes y después", "Before and after")}</p>
          <h2>{t("La primera pantalla en el celular", "The first screen on a phone")}</h2>
        </div>
        <figure>
          <img src={`${ASSETS}/today2-${lang}.webp`} alt={t("Primera pantalla actual", "Current first screen")} width={1170} height={2532} />
          <figcaption>{t("Hoy", "Today")}</figcaption>
        </figure>
        <figure>
          <img src={`${ASSETS}/draft2-${lang}.webp`} alt={t("Primera pantalla propuesta", "Proposed first screen")} width={1170} height={2532} />
          <figcaption>{t("Propuesta", "Proposed")}</figcaption>
        </figure>
      </section>

      <section className={s.block}>
        <p className={s.kicker}>01 · {t("Diagnóstico", "Audit")}</p>
        <h2>{t("Lo que encontré en la web actual", "What I found on the current website")}</h2>
        <p className={s.lead}>{t("Ya funciona: cuatro idiomas, precios y condiciones publicados, fotos reales, cobertura de prensa y registro de visitantes. Revisado el 7 de diciembre de 2026.", "Already working: four languages, published prices and terms, real photos, press coverage and visitor registration. Checked December 7, 2026.")}</p>
        <ol className={s.findings}>
          {findings.map(([title, problem, fix]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{problem}</p>
              <p className={s.fix}>→ {fix}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.dark}>
        <div className={s.block}>
          <p className={s.kicker}>02 · {t("Posicionamiento", "Positioning")}</p>
          <h2>{t("Donde la inversión se encuentra con el paraíso.", "Where real estate meets paradise.")}</h2>
          <p className={s.lead}>{t("Un evento premium internacional de inmobiliaria y estilo de vida en el Caribe. La inversión y los negocios van en el centro; el Caribe hace que sea inolvidable. Ni feria genérica, ni fiesta de playa, ni web de turismo.", "A premium international real estate and lifestyle event in the Caribbean. Investment and business sit at the centre; the Caribbean makes it unforgettable. Not a generic trade fair, a beach party or a tourism site.")}</p>
        </div>
      </section>

      <section className={s.block}>
        <p className={s.kicker}>03 · {t("Estructura y recorridos", "Structure and journeys")}</p>
        <h2>{t("Cada público sabe adónde ir", "Every audience knows where to go")}</h2>
        <p className={s.sitemap}>{t("Portada con todo · Programa · Patrocina · Expón · Visítanos · Prensa", "Home with everything · Programme · Sponsor · Exhibit · Visit · Press")}</p>
        <div className={s.journeys}>
          {journeys.map(([who, steps, goal]) => (
            <div key={who}>
              <h3>{who}</h3>
              <ol>
                {steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p>{goal}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={s.block}>
        <p className={s.kicker}>04 · {t("Gestión de contactos", "Lead management")}</p>
        <h2>{t("Que ninguna consulta se quede sin respuesta", "No enquiry left unanswered")}</h2>
        <p className={s.lead}>{t("Cinco entradas separadas (patrocinio, expositor, visitante, prensa, general), aviso inmediato al equipo y una hoja compartida o su CRM actual. Sin construir un CRM propio antes del evento.", "Five separate inboxes (sponsor, exhibitor, visitor, press, general), an instant alert to the team and a shared sheet or your current CRM. No custom CRM before the event.")}</p>
        <ol className={s.stages}>
          {stages.map((stage) => (
            <li key={stage}>{stage}</li>
          ))}
        </ol>
      </section>

      <section className={s.block}>
        <p className={s.kicker}>05 · {t("Medición", "Measurement")}</p>
        <h2>{t("Saber qué trae negocio", "Know what brings business")}</h2>
        <table className={s.table}>
          <tbody>
            {events.map(([id, name]) => (
              <tr key={id}>
                <th scope="row">{name}</th>
                <td><code>{id}</code></td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={s.small}>{t("Cada campaña usa su propia dirección, por ejemplo:", "Each campaign gets its own address, for example:")} <code>/sponsor?utm_source=email&amp;utm_campaign=banks</code>. {t("El origen viaja con la consulta.", "The source travels with the enquiry.")}</p>
      </section>

      <section className={s.block}>
        <p className={s.kicker}>06 · {t("Plan", "Roadmap")}</p>
        <h2>{t("Primero lo que vende", "What sells comes first")}</h2>
        <div className={s.journeys}>
          <div>
            <h3>{t("Fase 1 · Ya", "Phase 1 · Now")}</h3>
            <ol>
              <li>{t("Navegación simple y nueva portada", "Simple navigation and new home page")}</li>
              <li>{t("Página de patrocinio y comparación", "Sponsor page and comparison")}</li>
              <li>{t("Formularios, WhatsApp, dossier", "Forms, WhatsApp, prospectus")}</li>
            </ol>
          </div>
          <div>
            <h3>{t("Fase 2 · Marca y ventas", "Phase 2 · Brand and sales")}</h3>
            <ol>
              <li>{t("Sistema visual y logo final", "Visual system and final logo")}</li>
              <li>{t("Conceptos de patrocinio y dossier final", "Placement concepts and final prospectus")}</li>
              <li>{t("Expositores y reserva de stands", "Exhibitors and stand booking")}</li>
            </ol>
          </div>
          <div>
            <h3>{t("Fase 3 · Público", "Phase 3 · Visitors")}</h3>
            <ol>
              <li>{t("Programa con horarios", "Programme with times")}</li>
              <li>{t("Destino, experiencias, piezas de marketing", "Destination, experiences, marketing assets")}</li>
              <li>{t("Francés e italiano, redirecciones, datos de evento para buscadores", "French and Italian, redirects, event data for search engines")}</li>
            </ol>
          </div>
        </div>
      </section>

      <section className={s.block}>
        <p className={s.kicker}>07 · {t("Lo que necesito de ustedes", "What I need from you")}</p>
        <ul className={s.needs}>
          <li>{t("Datos de la 1.ª edición y del público", "1st edition and audience data")}</li>
          <li>{t("Aprobar los tres niveles y sus nombres", "Approval of the three levels and their names")}</li>
          <li>{t("Confirmar el Paquete 4: no menciona entrevista, fotos, prensa ni pases", "Confirm Package 4: it lists no interview, photos, press release or passes")}</li>
          <li>{t("Programa con horarios, ponentes y artistas", "Programme with times, speakers and artists")}</li>
          <li>{t("Plano con numeración de stands", "Floor plan with stand numbers")}</li>
          <li>{t("Fotos en alta resolución y video", "High resolution photos and video")}</li>
          <li>{t("Logos y perfiles de los patrocinadores actuales", "Current sponsors’ logos and profiles")}</li>
        </ul>
      </section>

      <section className={`${s.block} ${s.end}`}>
        <h2>{t("Precio y plazos: los acordamos juntos.", "Price and timing: to be agreed together.")}</h2>
        <p className={s.lead}>{t("El festival empieza el 21 de enero. Cuanto antes arranque la fase 1, más podrá ayudar a vender.", "The festival starts on January 21. The sooner phase 1 starts, the more it can help sell.")}</p>
        <a className={s.button} href={`mailto:${MAIL}`}>{MAIL}</a>
        <p className={s.small}>Jan Brunnenkant · Well Edge Creative</p>
      </section>
    </main>
  );
}

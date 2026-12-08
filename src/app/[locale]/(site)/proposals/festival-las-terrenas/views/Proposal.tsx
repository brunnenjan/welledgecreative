/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import { ASSETS, href, photo, pick, site, type Lang } from "../i18n";
import Showcase, { Unfold } from "./Showcase";
import Visuals from "./Visuals";
import s from "./proposal.module.css";

// Discover, experience, understand, trust, decide. Link-only page, but the repository is public:
// no agency prices here, and funding figures, scenarios and company names stay in the private annex.
const PHONE = "4915789150323";

export default function Proposal({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const other: Lang = lang === "es" ? "en" : "es";
  const list = (es: string, en: string) => t(es, en).split("|");
  const items = (es: string, en: string) => list(es, en).map((x) => <li key={x}>{x}</li>);
  const talk = `https://wa.me/${PHONE}?text=${encodeURIComponent(t("Hola Jan, me gustaría conversar sobre la propuesta del festival.", "Hi Jan, I would like to talk about the festival proposal."))}`;
  const head = (kicker: string, title: string, lead?: string) => (
    <header className={s.head}>
      <p className={s.kicker}>{kicker}</p>
      <h2>{title}</h2>
      {lead && <p className={s.lead}>{lead}</p>}
    </header>
  );
  const table = (columns: string[], rows: string[][]) => (
    <div className={s.scroll}>
      <table className={s.table}>
        <thead>
          <tr>{columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first}>
              <th scope="row">{first}</th>
              {rest.map((cell, i) => <td key={i} data-label={columns[i + 1]}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const chapter = (id: string, title: string, hint: string, body: ReactNode) => (
    <details id={id} className={s.chapter}>
      <summary><strong>{title}</strong><span>{hint}</span></summary>
      <div>{body}</div>
    </details>
  );
  const audit: [string, string, string, string][] = [
    [t("Primera pantalla", "First screen"), t("La web reúne a tres públicos en una sola página larga.", "The website brings three audiences together on one long page."), t("Cada persona tarda más en encontrar lo suyo.", "Each person takes longer to find what matters to them."), t("Fecha, lugar, entrada gratis y un camino por público.", "Date, place, free entry and one path per audience.")],
    [t("Patrocinio", "Sponsorship"), t("Siete paquetes completos, presentados uno tras otro.", "Seven complete packages, presented one after another."), t("Comparar y decidir exige más esfuerzo.", "Comparing and deciding takes more effort."), t("Tres niveles, tabla comparativa, dossier y formulario corto.", "Three levels, comparison table, prospectus and a short form.")],
    [t("Contacto", "Contact"), t("El WhatsApp es la puerta principal para todo.", "WhatsApp is the main door for everything."), t("Las consultas llegan mezcladas y son difíciles de seguir.", "Enquiries arrive mixed together and are hard to follow up."), t("Consultas por tipo, con responsable y próximo paso.", "Enquiries by type, each with an owner and a next step.")],
    [t("Perfiles de patrocinadores", "Sponsor profiles"), t("Los paquetes incluyen una página propia con foto y perfil.", "Packages include an own page with photo and profile."), t("Completar esas páginas da confianza al siguiente patrocinador.", "Completing those pages builds confidence with the next sponsor."), t("Completar los perfiles actuales y mostrarlos.", "Complete the current profiles and show them.")],
    [t("Vigencia", "Currency"), t("Hay un plazo recomendado del 30 de noviembre de 2026 que ya pasó.", "A recommended date of November 30, 2026 has passed."), t("Un decisor puede dudar de si la oferta sigue abierta.", "A decision maker may wonder whether the offer is still open."), t("Mostrar solo plazos vigentes.", "Show current deadlines only.")],
    [t("Paquete 4", "Package 4"), t("No menciona entrevista, fotos ni pases, que sí tiene el Paquete 2.", "It lists no interview, photos or passes, which Package 2 has."), t("Puede generar preguntas en la negociación.", "It can raise questions in a negotiation."), t("Confirmar el contenido exacto.", "Confirm the exact content.")],
  ];

  const concepts: [string, string, string, string, string, string][] = [
    [t("Aliado Financiero Oficial", "Official Financial Partner"), t("Banca, seguros, pagos", "Banking, insurance, payments"), t("Compradores que necesitan financiar", "Buyers who need financing"), t("Rincón de asesoría hipotecaria y charla", "Mortgage advice corner and a talk"), t("Asociación con la decisión de compra", "Association with the buying decision"), t("Solicitudes de préstamo y pólizas", "Loan and policy conversations")],
    [t("Aliado Inmobiliario Oficial", "Official Real Estate Partner"), t("Desarrolladoras y proyectos", "Developers and projects"), t("Inversionistas y agentes", "Investors and agents"), t("Pabellón destacado y presentaciones", "Featured pavilion and presentations"), t("Liderazgo en el sector", "Leadership in the sector"), t("Presentar proyectos y preventas", "Present projects and pre-sales")],
    [t("Aliado de Movilidad", "Official Mobility Partner"), t("Autos, motos, transporte", "Cars, motorcycles, transport"), t("Familias, residentes, inversionistas", "Families, residents, investors"), t("Exhibición de vehículos y traslados VIP", "Vehicle display and VIP transfers"), t("Presencia viva, no solo un logo", "A living presence, not just a logo"), t("Pruebas y contactos", "Test drives and contacts")],
    [t("Aliado de Hospitalidad", "Official Hospitality Partner"), t("Hoteles y resorts", "Hotels and resorts"), t("Visitantes internacionales e invitados", "International visitors and guests"), t("Alojamiento oficial y recepción", "Official lodging and a reception"), t("Anfitrión del destino", "Host of the destination"), t("Reservas y relaciones", "Bookings and relationships")],
    [t("Aliado Tecnológico", "Official Technology Partner"), t("Software, equipos, servicios digitales", "Software, hardware, digital services"), t("Empresas y profesionales", "Companies and professionals"), t("Registro digital y demostraciones", "Digital check-in and demos"), t("Imagen de innovación", "Innovation positioning"), t("Demostrar el producto", "Show the product")],
    [t("Aliado de Conectividad", "Official Connectivity Partner"), t("Telecomunicaciones", "Telecoms"), t("Todo el público", "Every visitor"), t("Wi-Fi del evento y punto de carga", "Event Wi-Fi and charging point"), t("Utilidad que se recuerda", "A useful memory"), t("Altas y visibilidad", "Sign-ups and visibility")],
    [t("Escenario principal", "Main Stage Partner"), t("Consumo masivo, bebidas, banca", "Consumer brands, beverages, banking"), t("Público de conciertos y charlas", "Concert and talk audience"), t("Nombre del escenario y pantalla", "Stage naming and screen"), t("El lugar más visto", "The most watched place"), t("Alcance en el sitio", "On-site reach")],
    [t("Experiencia VIP", "VIP Experience Partner"), t("Premium: seguros, joyería, autos, bebidas", "Premium: insurance, jewellery, cars, drinks"), t("Inversionistas e invitados", "Investors and invited guests"), t("Lounge y encuentro privado", "Lounge and private gathering"), t("Cercanía con decisores", "Closeness to decision makers"), t("Relaciones de alto valor", "High value relationships")],
    [t("Experiencia familiar", "Family Experience Partner"), t("Alimentos, retail, educación, salud", "Food, retail, education, health"), t("Familias y residentes", "Families and residents"), t("Área infantil y juegos", "Kids’ area and games"), t("Afecto de marca", "Brand affection"), t("Preferencia local", "Local preference")],
    [t("Turismo", "Tourism Partner"), t("Excursiones, aerolíneas, destino", "Excursions, airlines, destination bodies"), t("Visitantes de fuera", "Visitors from elsewhere"), t("Guía del destino y salidas", "Destination guide and trips"), t("Parte del viaje", "Part of the journey"), t("Ventas de experiencias", "Experience sales")],
    [t("Sostenibilidad", "Sustainability Partner"), t("Energía, agua, reciclaje", "Energy, water, recycling"), t("Comunidad e instituciones", "Community and institutions"), t("Puntos limpios y limpieza de playa", "Recycling points and beach clean-up"), t("Compromiso demostrable", "Demonstrable commitment"), t("Reputación", "Reputation")],
    [t("Construcción y desarrollo", "Construction and Development Partner"), t("Materiales y proveedores", "Materials and suppliers"), t("Desarrolladoras y constructores", "Developers and builders"), t("Muestra de materiales y charla técnica", "Material showcase and technical talk"), t("Proveedor de referencia", "Preferred supplier"), t("Contratos B2B", "B2B contracts")],
  ];

  const journey: string[][] = list(
    "Identificación~Elegir empresas con motivo claro~Lista priorizada~Equipo del festival~Asignar responsable;Introducción personal~Abrir la puerta con confianza~Invitación breve y resumen de 2 páginas~Fede y equipo~Enviar y llamar;Página de patrocinio~Explicar el valor en minutos~Página y dossier~Equipo del festival~Enviar el enlace;Conversación~Entender objetivos~Guion de preguntas~Fede y equipo~Anotar objetivos;Propuesta a medida~Unir objetivo y paquete~Propuesta de 2 a 3 páginas~Equipo del festival, con plantilla de Well Edge~Entregar en 48 horas;Negociación~Cerrar condiciones~Condiciones publicadas~Fede~Fecha de decisión;Acuerdo~Dejarlo por escrito~Contrato~Organización~Firmar;Pago~Cobrar lo acordado~Factura y calendario~Organización~Confirmar ingreso;Activación~Cumplir y documentar~Lista de beneficios y reporte~Equipo del festival~Programar entregas",
    "Identification~Choose companies with a clear reason~Prioritised list~Festival team~Assign an owner;Personal introduction~Open the door with trust~Short invitation and 2 page summary~Fede and team~Send and call;Sponsorship page~Explain the value in minutes~Page and prospectus~Festival team~Send the link;Conversation~Understand their goals~Question guide~Fede and team~Note the goals;Tailored proposal~Connect goal and package~2 to 3 page proposal~Festival team, with a Well Edge template~Deliver within 48 hours;Negotiation~Close the terms~Published conditions~Fede~Set a decision date;Agreement~Put it in writing~Contract~Organiser~Sign;Payment~Collect what was agreed~Invoice and schedule~Organiser~Confirm receipt;Activation~Deliver and document~Benefit checklist and report~Festival team~Schedule deliveries",
  ).join("|").split(";").map((row) => row.split("~"));

  const weeks: { when: string; name: string; goal: string; out: string; who: string; measure: string; needs: string; decide: string }[] = [
    { when: t("7 – 13 dic", "Dec 7 – 13"), name: t("Base comercial", "Commercial foundation"), goal: t("Ordenar la oferta y empezar a contactar.", "Get the offer in order and start reaching out."), out: t("Inventario de patrocinios, lista de prospectos, mensajes base, página de patrocinio, primeros contactos.", "Sponsorship inventory, prospect list, core messages, sponsor page, first contacts."), who: t("Equipo del festival; Well Edge prepara materiales", "Festival team; Well Edge prepares materials"), measure: t("Prospectos con responsable; primeros contactos enviados.", "Prospects with an owner; first contacts sent."), needs: t("Acuerdos actuales y datos de la 1.ª edición.", "Current agreements and 1st edition data."), decide: t("Objetivo económico, alcance y modelo de colaboración.", "Financial objective, scope and collaboration model.") },
    { when: t("14 – 20 dic", "Dec 14 – 20"), name: t("Aliados principales", "Premium partners"), goal: t("Reuniones con quienes pueden liderar.", "Meetings with those who can lead."), out: t("Introducciones personales y propuestas a medida.", "Personal introductions and tailored proposals."), who: t("Fede y equipo, con plantillas", "Fede and team, with templates"), measure: t("Reuniones agendadas y propuestas entregadas.", "Meetings booked and proposals delivered."), needs: t("Disponibilidad de Fede.", "Fede’s availability."), decide: t("Qué categorías exclusivas se ofrecen. Condición de cancelación antes del 21 de diciembre.", "Which exclusive categories are offered. Note the December 21 cancellation date.") },
    { when: t("21 – 27 dic", "Dec 21 – 27"), name: t("Regional y local", "Regional and local"), goal: t("Sumar comercios, hoteles y expositores cercanos.", "Bring in nearby businesses, hotels and exhibitors."), out: t("Campaña local, ofertas de entrada y stands.", "Local campaign, entry level offers and stands."), who: t("Equipo del festival", "Festival team"), measure: t("Consultas, reservas y visitas.", "Enquiries, bookings and visits."), needs: t("Semana de Navidad: respuestas más lentas.", "Christmas week: slower replies."), decide: t("Quién atiende durante los feriados.", "Who covers the holidays.") },
    { when: t("28 dic – 3 ene", "Dec 28 – Jan 3"), name: t("Negociación y compromiso", "Negotiation and commitment"), goal: t("Convertir conversaciones en acuerdos.", "Turn conversations into agreements."), out: t("Seguimientos, ajustes de propuesta, contratos.", "Follow-ups, proposal adjustments, contracts."), who: t("Fede y organización", "Fede and organiser"), measure: t("Acuerdos firmados y pagos recibidos.", "Agreements signed and payments received."), needs: t("Feriados de fin de año.", "Year end holidays."), decide: t("Calendario de pago para quien confirme tarde.", "Payment schedule for late confirmations.") },
    { when: t("4 – 10 ene", "Jan 4 – 10"), name: t("Impulso final", "Final push"), goal: t("Cerrar lo abierto antes de producir.", "Close what is open before production."), out: t("Último seguimiento, inventario restante, campaña de visitantes.", "Last follow-up, remaining inventory, visitor campaign."), who: t("Equipo del festival; Well Edge prepara materiales", "Festival team; Well Edge prepares materials"), measure: t("Saldos cobrados; registros de visitantes.", "Balances collected; visitor registrations."), needs: t("Saldo antes del 6 de enero. Plazos de imprenta por confirmar.", "Balance due before January 6. Print deadlines to be confirmed."), decide: t("Fecha límite real para materiales con logo.", "Real cut-off for branded materials.") },
    { when: t("11 – 20 ene", "Jan 11 – 20"), name: t("Activación", "Activation and readiness"), goal: t("Que cada patrocinador reciba lo prometido.", "Every sponsor gets what was promised."), out: t("Lista de entregas, piezas, horarios, plan de fotos y reporte.", "Delivery checklist, artwork, schedule, photo and report plan."), who: t("Equipo del festival", "Festival team"), measure: t("Beneficios listos por patrocinador.", "Benefits ready per sponsor."), needs: t("Logos y materiales de cada aliado.", "Each partner’s logos and files."), decide: t("Responsable en sitio por patrocinador.", "On-site owner per sponsor.") },
  ];

  const stages = list("Identificada|Contactada|Calificada|Reunión|Propuesta|Negociación|Confirmada|Pago pendiente|Pagada|Perdida", "Identified|Contacted|Qualified|Meeting|Proposal|Negotiation|Confirmed|Payment pending|Paid|Lost");


  const nav: [string, string][] = [
    ["cambio", t("Antes y después", "Before and after")],
    ["web", t("La web", "Website")],
    ["patrocinio", t("Materiales", "Materials")],
    ["estrategia", t("Estrategia", "Strategy")],
  ];

  return (
    <main className={s.page} id="top">
      <header className={s.top}>
        <a className={s.brand} href="#top" aria-label="Well Edge Creative">
          <img src="/proposals/festival-las-terrenas/welledge.webp" alt="Well Edge Creative" width={900} height={326} />
        </a>
        <nav className={s.chapters} aria-label={t("Secciones", "Sections")}>
          {nav.map(([id, name]) => <a key={id} href={`#${id}`}>{name}</a>)}
        </nav>
        <nav>
          <a href={href(other)} hrefLang={other} lang={other}>{other === "es" ? "Español" : "English"}</a>
          <a className={s.topButton} href={talk}>{t("Conversemos", "Let’s talk")}</a>
        </nav>
      </header>

      {/* 1 · A short, personal opening */}
      <section className={s.hero}>
        <img className={s.heroPhoto} src={photo("beach-bay-s")} alt={t("Playa Bonita, Las Terrenas", "Playa Bonita, Las Terrenas")} />
        <div className={s.heroText}>
          <p className={s.kicker}>{t("Estimado Fede:", "Dear Fede,")}</p>
          <h1>{t("Más alianzas. Más oportunidades. Un festival más fuerte.", "More partnerships. More opportunity. A stronger festival.")}</h1>
          <p>{t("Un enlace. Nuevas oportunidades. Menos tiempo explicando, más tiempo construyendo alianzas.", "One link. New opportunities. Less time explaining, more time building partnerships.")}</p>
        </div>
        <div className={s.heroLogo}>
          <img src={`${ASSETS}/logo3.svg`} alt={t("Logo del festival", "Festival logo")} width={925} height={592} />
        </div>
      </section>

      {/* 2 · Before and after: the same screens, side by side */}
      <section className={s.change} id="cambio">
        {head(t("Antes y después", "Before and after"), t("La misma identidad. Una presencia más fuerte.", "The same identity. A stronger presence."))}
        <div className={s.pairs}>
          <figure>
            <figcaption><b>{t("Hoy", "Today")}</b>{t("La web actual en computadora", "The current website on desktop")}</figcaption>
            <img src={`${ASSETS}/today-desktop-${lang}.webp`} alt={t("Portada actual en computadora", "Current homepage on desktop")} width={1600} height={1000} loading="lazy" />
          </figure>
          <figure className={s.after}>
            <figcaption><b>{t("Propuesta", "Proposed")}</b>{t("La nueva portada", "The new homepage")}</figcaption>
            <a href={site(lang)} target="_blank" rel="noopener">
              <img src={`${ASSETS}/home5-${lang}.webp`} alt={t("Portada propuesta en computadora", "Proposed homepage on desktop")} width={1600} height={1100} loading="lazy" />
            </a>
          </figure>
        </div>
        <div className={s.compare}>
          <figure>
            <img src={`${ASSETS}/today2-${lang}.webp`} alt={t("Primera pantalla actual en el celular", "Current first screen on a phone")} width={1170} height={2532} />
            <figcaption>{t("Hoy", "Today")}</figcaption>
          </figure>
          <figure className={s.after}>
            <img src={`${ASSETS}/draft8-${lang}.webp`} alt={t("Primera pantalla propuesta en el celular", "Proposed first screen on a phone")} width={1170} height={2532} />
            <figcaption>{t("Propuesta", "Proposed")}</figcaption>
          </figure>
          <ol className={s.shifts}>
            {([
              [t("Un mensaje para todos", "One message for everyone"), t("Un camino para cada público", "A path for each audience")],
              [t("Mucha información a la vez", "A lot of information at once"), t("Lo esencial primero, el detalle a un clic", "Essentials first, detail one click away")],
              [t("Siete paquetes difíciles de comparar", "Seven packages that are hard to compare"), t("Tres niveles y una tabla clara", "Three levels and one clear table")],
            ] as const).map(([before, after]) => (
              <li key={before}><span>{before}</span><strong>{after}</strong></li>
            ))}
            <li className={s.more}><Unfold to="diagnostico">{t("Ver el diagnóstico completo →", "See the full audit →")}</Unfold></li>
          </ol>
        </div>
      </section>

      {/* 3 · The website itself */}
      <section className={s.stage} id="web">
        <h2>{t("Un festival. Tres formas de participar.", "One festival. Three ways to take part.")}</h2>
        <p>{t("Haga clic y explore.", "Click and explore.")}</p>
        <Showcase lang={lang} />
        <p className={s.concept}>{t("Concepto creativo avanzado y no oficial de Well Edge Creative, desarrollado para su evaluación.", "Advanced, unofficial creative concept by Well Edge Creative, developed for your evaluation.")}</p>
      </section>

      {/* 4 · What a sponsor gets to see */}
      <section className={s.sponsor} id="patrocinio">
        {head(t("Para vender", "Made to sell"), t("Su patrocinador se ve dentro", "Your sponsor sees itself inside"))}
        <Visuals lang={lang} />
        <p className={s.status}>{t("Visualizaciones conceptuales.", "Concept visuals.")}</p>
        <div className={s.tiles}>
          {([
            [`${ASSETS}/web9-sponsor-${lang}.webp`, site(lang, "sponsor"), t("Página para patrocinadores", "Sponsor page")],
            [`${ASSETS}/cover4-prospectus-${lang}.webp`, `${ASSETS}/prospectus-${lang}.pdf`, t("Dossier de patrocinio", "Sponsorship prospectus")],
            [`${ASSETS}/cover4-brochure-${lang}.webp`, `${ASSETS}/brochure-${lang}.pdf`, t("Folleto de expositores", "Exhibitor brochure")],
            [`${ASSETS}/identity4-${lang}.webp`, href(lang, "identity"), t("Identidad visual", "Visual identity")],
          ] as const).map(([img, to, name]) => (
            <a key={name} href={to} target="_blank" rel="noopener">
              <img src={img} alt="" loading="lazy" />
              <strong>{name}</strong>
            </a>
          ))}
        </div>
        <p className={s.links}><a href={href(lang, "kit")} target="_blank" rel="noopener">{t("Abrir el kit de ventas: mensajes y gráficas listas", "Open the sales kit: ready messages and graphics")}</a></p>
      </section>

      {/* 5 · The direction: one place, sponsors, the road to January */}
      <section className={s.plan} id="estrategia">
        {head(t("La dirección", "The direction"), t("Un solo lugar para todo el festival", "One home for the whole festival"), t("Un punto de encuentro internacional de inmobiliaria, inversión, negocios, turismo, cultura y vida caribeña, con una fuente fiable para cada público.", "An international meeting point for real estate, investment, business, tourism, culture and Caribbean life, with one reliable source for every audience."))}
        <ol className={s.flow}>
          {list("WhatsApp|Correo|Redes sociales|Prensa|Redes de negocios|La web del festival", "WhatsApp|Email|Social media|Press|Business networks|The festival website").map((x) => <li key={x}>{x}</li>)}
        </ol>

        <h3 className={s.sub}>{t("Cómo atraer patrocinadores", "How to attract sponsors")}</h3>
        <ol className={`${s.timeline} ${s.four}`}>
          {([
            [t("Preparar la oferta", "Prepare the offer"), t("Página, paquetes, dossier y contacto, en español e inglés.", "Page, packages, prospectus and contact, in Spanish and English.")],
            [t("Llegar a quien corresponde", "Reach the right companies"), t("Primero su red: bancos, desarrolladores, hoteles, autos, telecom, construcción y servicios.", "Your network first: banks, developers, hotels, car brands, telecoms, construction and services.")],
            [t("Hacerlo visible", "Make it tangible"), t("Cada empresa ve cómo podría estar presente su marca.", "Each company sees how its brand could appear.")],
            [t("Seguir y cerrar", "Follow up and close"), t("Una lista simple: interés, respuesta, reunión, acuerdo y pago.", "A simple list: interest, reply, meeting, agreement and payment.")],
          ] as const).map(([name, text], i) => (
            <li key={name}><span>{i + 1}</span><strong>{name}</strong><p>{text}</p></li>
          ))}
        </ol>
        <p className={s.note}>{t("La web sola no vende patrocinios: apoya un trabajo comercial activo. Las relaciones, la negociación y los acuerdos son suyos; Well Edge Creative aporta estrategia, presentación y materiales. Ningún resultado está garantizado, y los sectores son posibles interesados, no socios confirmados.", "A website alone does not sell sponsorships: it supports active sales work. Relationships, negotiation and agreements stay with you; Well Edge Creative brings strategy, presentation and material. No result is guaranteed, and the sectors are prospects, not confirmed partners.")}</p>
        <p className={s.links}>
          <Unfold to="captacion">{t("A quién y cómo →", "Who and how →")}</Unfold>
          <Unfold to="gestion">{t("Cómo se hace el seguimiento →", "How follow-up works →")}</Unfold>
        </p>

        <h3 className={s.sub}>{t("El camino hasta el festival", "The road to the festival")}</h3>
        <ol className={s.timeline}>
          {([
            [t("Preparar", "Prepare"), t("Terminar la plataforma, confirmar datos y alistar los materiales.", "Finish the platform, confirm the facts and ready the material.")],
            [t("Conectar", "Connect"), t("Activar su red, compartir y acompañar las conversaciones.", "Activate your network, share and support the conversations.")],
            [t("Activar", "Activate"), t("Cerrar lo acordado, comunicar y preparar la presentación oficial.", "Close what is agreed, communicate and prepare the official presentation.")],
          ] as const).map(([name, text]) => (
            <li key={name}><strong>{name}</strong><p>{text}</p></li>
          ))}
        </ol>
        <p className={s.note}>{t("El calendario depende de cuándo empecemos y de las aprobaciones. Para reunir juntos: cifras de la 1.ª edición, expositores y patrocinadores 2027, testimonios autorizados, ponentes, programa final y plano.", "The schedule depends on when we start and on approvals. To gather together: figures from the 1st edition, 2027 exhibitors and sponsors, approved testimonials, speakers, the final programme and the site plan.")}</p>
        <p className={s.links}><Unfold to="plan-detalle">{t("Plan detallado →", "Detailed plan →")}</Unfold></p>
      </section>

      {/* 6 · Optional detail */}
      <section className={s.appendix} id="anexo">
        {head(t("Para profundizar", "If you want more"), t("El detalle, cuando lo necesite", "The detail, when you need it"))}
        {chapter("roles", t("Quién hace qué", "Who does what"), t("Estrategia, materiales, envío, consultas, negociación y cobro", "Strategy, materials, sending, enquiries, negotiation and payment"),
          table([t("Actividad", "Activity"), "Well Edge Creative", t("Equipo del festival", "Festival team"), t("Aparte", "Separate")], [
          [t("Estrategia comercial", "Commercial strategy"), t("Propone", "Proposes"), t("Decide y aprueba", "Decides and approves"), "–"],
          [t("Materiales de venta", "Sales materials"), t("Prepara", "Prepares"), t("Aporta datos y aprueba", "Provides data and approves"), t("Impresión y video", "Print and video")],
          [t("Distribución", "Distribution"), t("Prepara mensajes y plan", "Prepares messages and plan"), t("Envía a su red, socios y prensa", "Sends to network, partners and press"), t("Publicidad B2B, con presupuesto propio", "B2B ads, own budget")],
          [t("Calificar consultas", "Qualifying enquiries"), t("Formulario y guía de preguntas", "Form and question guide"), t("Responde y califica", "Replies and qualifies"), "–"],
          [t("Negociación", "Negotiation"), "–", t("Fede o quien designe", "Fede or a delegate"), "–"],
          [t("Contrato y cobro", "Contract and payment"), "–", t("Organización", "Organiser"), t("Asesoría legal", "Legal advice")],
        ]))}
        {chapter("diagnostico", t("Diagnóstico completo de la web", "Full website audit"), t("Revisado el 7 de diciembre de 2026", "Reviewed December 7, 2026"),
          table([t("Tema", "Topic"), t("Observación", "Observation"), t("Efecto en el negocio", "Business impact"), t("Mejora propuesta", "Proposed improvement")], audit.map((row) => [...row])))}
        {chapter("captacion", t("Captación de patrocinadores", "Sponsor acquisition"), t("A quién, en qué orden y cada paso de la venta", "Who, in what order and every step of the sale"), <>
          <div className={s.columns}>
            <div><h3>{t("A quién", "Who")}</h3><ul>{items("Banca, seguros y pagos|Inmobiliaria, construcción y materiales|Turismo y hotelería|Movilidad, energía y conectividad|Consumo y estilo de vida|Comercios de Las Terrenas y Samaná", "Banking, insurance and payments|Real estate, construction and materials|Tourism and hospitality|Mobility, energy and connectivity|Consumer and lifestyle|Businesses in Las Terrenas and Samaná")}</ul></div>
            <div><h3>{t("En qué orden", "In what order")}</h3><ul>{items("Hay un contacto personal|El público del festival le interesa|Opera o crece en Samaná|Puede decidir antes de enero|El tamaño del paquete le corresponde", "There is a personal contact|The festival audience matters to them|They operate or grow in Samaná|They can decide before January|The package size fits them")}</ul></div>
            <div><h3>{t("Después de una consulta", "After an enquiry")}</h3><ul>{items("Llega a una persona, no a un buzón|Respuesta en un día laborable (por acordar)|Conversación corta sobre objetivos|Propuesta escrita|Disponibilidad y pago por escrito", "It reaches a person, not a mailbox|Reply within one working day (to be agreed)|A short conversation about goals|A written proposal|Availability and payment in writing")}</ul></div>
          </div>
          {table([t("Etapa", "Stage"), t("Objetivo", "Objective"), t("Material", "Material"), t("Responsable", "Owner"), t("Próximo paso", "Next action")], journey)}
        </>)}
        {chapter("plan-detalle", t("Plan de acción por semana", "Week by week action plan"), t("Un ejemplo de calendario: depende de la fecha de inicio", "An example schedule: it depends on the start date"),
          <div className={s.weeks}>
            {weeks.map((w, i) => (
              <div key={w.when}>
                <h3>{t("Semana", "Week")} {i + 1} · {w.when} · {w.name}</h3>
                <p>{w.goal}</p>
                <dl>
                  <dt>{t("Entregables", "Deliverables")}</dt><dd>{w.out}</dd>
                  <dt>{t("Responsable", "Responsible")}</dt><dd>{w.who}</dd>
                  <dt>{t("Indicadores", "Indicators")}</dt><dd>{w.measure}</dd>
                  <dt>{t("Depende de", "Depends on")}</dt><dd>{w.needs}</dd>
                  <dt>{t("Decisión clave", "Key decision")}</dt><dd>{w.decide}</dd>
                </dl>
              </div>
            ))}
          </div>)}
        {chapter("alianzas", t("Alianzas con nombre propio", "Named partnerships"), t("Ideas por validar: ninguna está vendida ni reservada", "Ideas to validate: none is sold or reserved"),
          table([t("Alianza", "Partnership"), t("Sectores", "Industries"), t("Público", "Audience"), t("Activación", "Activation"), t("Valor de marca", "Brand value"), t("Objetivo", "Business goal")], concepts.map((row) => [...row])))}
        {chapter("funciones", t("Lo que la nueva web ya hace", "What the new website already does"), t("Funciones del borrador", "Functions in the draft"), (
        <ul className={s.functions}>
          {([
            [t("Consultas con paquete elegido", "Enquiries with the chosen package"), t("El mensaje se abre escrito en WhatsApp o correo.", "The message opens ready written in WhatsApp or email.")],
            [t("Registro de visitantes", "Visitor registration"), t("Directo a su Eventbrite y su formulario.", "Straight to your Eventbrite and your form.")],
            [t("Casting de la Reina", "Queen casting"), t("Requisitos, fechas y acceso a la inscripción oficial.", "Requirements, dates and a way into the official application.")],
            [t("Una página por público", "A page for each audience"), t("Patrocinadores, expositores y visitantes, cada una con su enlace y vista previa.", "Sponsors, exhibitors and visitors, each with its own link and preview.")],
            [t("Pensada para el celular", "Built for the phone"), t("Un botón fijo con la acción de cada página.", "A fixed button with the action of each page.")],
            [t("Seis idiomas", "Six languages"), t("Español e inglés listos para su revisión; los demás son un borrador.", "Spanish and English ready for your review; the others are a draft.")],
          ] as const).map(([name, text]) => (
            <li key={name}><strong>{name}</strong><span>{text}</span></li>
          ))}
        </ul>
        ))}
        {chapter("gestion", t("Seguimiento y medición", "Pipeline and measurement"), t("Un tablero simple, con datos de ejemplo", "A simple board, with example data"), <>
        <div className={s.dash}>
          <p className={s.badge}>{t("Datos de ejemplo, no son cifras reales", "Example data, not real figures")}</p>
          <ul className={s.kpis}>
            {([
              [t("Objetivo", "Objective"), t("Por confirmar", "To be confirmed")],
              [t("Confirmado", "Confirmed"), "US$ 18,000"],
              [t("Cobrado", "Received"), "US$ 9,000"],
              [t("Pendiente", "Outstanding"), "US$ 9,000"],
              [t("En conversación", "Pipeline value"), "US$ 54,000"],
              [t("Reuniones", "Meetings"), "6"],
              [t("Propuestas", "Proposals"), "4"],
              [t("Negociaciones", "Negotiations"), "2"],
            ] as const).map(([name, figure]) => <li key={name}><span>{name}</span><strong>{figure}</strong></li>)}
          </ul>
          {table([t("Empresa", "Company"), t("Etapa", "Stage"), t("Responsable", "Owner"), t("Próximo paso", "Next action"), t("Fecha", "Date")], [
            [t("Empresa A", "Company A"), stages[5], "Fede", t("Enviar condiciones", "Send terms"), t("15 dic", "Dec 15")],
            [t("Empresa B", "Company B"), stages[4], t("Equipo", "Team"), t("Llamar", "Call"), t("16 dic", "Dec 16")],
            [t("Empresa C", "Company C"), stages[7], t("Organización", "Organiser"), t("Confirmar pago", "Confirm payment"), t("18 dic", "Dec 18")],
          ])}
          <ol className={s.stages}>{stages.map((x) => <li key={x}>{x}</li>)}</ol>
          <p className={s.small}>{t("También se vigilan el inventario disponible y los plazos. Firmado y cobrado se cuentan por separado.", "Remaining inventory and deadlines are watched too. Signed and received are counted separately.")}</p>
        </div>
          <p>{t("En la web se miden: clic en patrocinar, descarga del dossier, consulta de patrocinio y de stand, registro de visitante y contacto por WhatsApp o correo. Cada campaña lleva su propia dirección.", "The website measures: sponsor button clicks, prospectus downloads, sponsor and stand enquiries, visitor registration and WhatsApp or email contact. Each campaign gets its own address.")}</p>
        </>)}
        {chapter("evidencia", t("Pruebas y reporte a patrocinadores", "Evidence and sponsor reporting"), t("Lo que conviene reunir ahora", "What is worth collecting now"),
          <p>{t("Asistencia real de la 1.ª edición, fotos y video en alta resolución, citas autorizadas, alcance en redes y resultados de expositores. Se separa siempre lo histórico, lo confirmado, lo proyectado y lo propuesto. Después del evento, cada patrocinador recibe un reporte de impacto: es la mejor venta para la 3.ª edición.", "Real attendance from the 1st edition, high resolution photos and video, approved quotes, social reach and exhibitor results. What is historical, confirmed, projected and proposed is always kept apart. After the event each sponsor receives an impact report: the best sales tool for the 3rd edition.")}</p>)}
        {chapter("cifras", t("Escenarios y empresas", "Scenarios and companies"), t("Anexo confidencial, en persona", "Confidential annex, in person"),
          <p>{t("Los escenarios de ingresos (hipotéticos, no resultados) y la lista priorizada de empresas están en un anexo que le entrego personalmente.", "Revenue scenarios (hypothetical, not results) and the prioritised company list are in an annex I hand to you personally.")}</p>)}
      </section>

      {/* 7 · The invitation */}
      <section className={s.invite}>
        <h2>{t("Fede, su festival tiene un enorme potencial.", "Fede, your festival has enormous potential.")}</h2>
        <p className={s.closing}>{t("Me gustaría ayudarle a darle la presencia, la visibilidad internacional y las herramientas comerciales que merece.", "I would like to help you give it the presence, the international visibility and the sales tools it deserves.")}</p>
        <p className={s.closing}>{t("Hablemos de cómo podemos hacerlo realidad juntos.", "Let’s talk about how we can make it happen together.")}</p>
        <p className={s.signature}>Jan Brunnenkant</p>
        <img className={s.signLogo} src="/proposals/festival-las-terrenas/welledge-light.webp" alt="Well Edge Creative" width={900} height={326} />
        <p className={s.closingAction}><a className={s.button} href={talk}>{t("Escribir por WhatsApp", "Message on WhatsApp")}</a></p>
      </section>

    </main>
  );
}

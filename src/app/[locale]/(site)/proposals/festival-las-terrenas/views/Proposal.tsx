/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import { ASSETS, href, photo, pick, site, type Lang } from "../i18n";
import Placements from "./Placements";
import Showcase, { Unfold } from "./Showcase";
import s from "./proposal.module.css";

// Discover, experience, understand, trust, decide. Link-only page, but the repository is public: the two
// fee options are shown on purpose; funding figures, scenarios and company names stay in the private annex.
const MAIL = "jan@welledgecreative.com";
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
    ["web", t("La web", "Website")],
    ["cambio", t("Antes y después", "Before and after")],
    ["patrocinio", t("Patrocinio", "Sponsorship")],
    ["plan", t("Plan", "Plan")],
    ["inversion", t("Inversión", "Investment")],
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
          <p>{t("Un solo enlace en lugar de explicar cada patrocinio: usted lo envía con un mensaje corto, y la nueva web presenta el festival, los paquetes y los precios en cualquier país.", "One link instead of explaining every sponsorship: you send it with a short message, and the new website presents the festival, the packages and the prices in any country.")}</p>
          <div className={s.actions}>
            <a className={s.button} href="#web">{t("Descubra la nueva web", "Discover the new website")}</a>
            <a className={`${s.button} ${s.ghost}`} href="#estrategia">{t("Explore la estrategia", "Explore the strategy")}</a>
          </div>
        </div>
        <div className={s.heroLogo}>
          <img src={`${ASSETS}/logo.webp`} alt={t("Logo del festival", "Festival logo")} width={1321} height={917} />
        </div>
      </section>

      {/* 2 · The website itself */}
      <section className={s.stage} id="web">
        <h2>{t("Su festival, presentado de nuevo.", "Your festival, presented anew.")}</h2>
        <p>{t("Es interactiva: desplácese, haga clic, cambie de público.", "It is interactive: scroll, click, switch audience.")}</p>
        <Showcase lang={lang} />
        <p className={s.concept}>{t("Concepto creativo avanzado y no oficial de Well Edge Creative, desarrollado para su evaluación.", "Advanced, unofficial creative concept by Well Edge Creative, developed for your evaluation.")}</p>
      </section>

      {/* 3 · Before and after: the same screens, side by side */}
      <section className={s.change} id="cambio">
        {head(t("Antes y después", "Before and after"), t("El mismo festival, mucho más claro", "The same festival, far clearer"))}
        <div className={s.pairs}>
          <figure>
            <figcaption><b>{t("Hoy", "Today")}</b>{t("La web actual en computadora", "The current website on desktop")}</figcaption>
            <img src={`${ASSETS}/today-desktop-${lang}.webp`} alt={t("Portada actual en computadora", "Current homepage on desktop")} width={1600} height={1000} loading="lazy" />
          </figure>
          <figure className={s.after}>
            <figcaption><b>{t("Propuesta", "Proposed")}</b>{t("La nueva portada", "The new homepage")}</figcaption>
            <a href={site(lang)} target="_blank" rel="noopener">
              <img src={`${ASSETS}/home4-${lang}.webp`} alt={t("Portada propuesta en computadora", "Proposed homepage on desktop")} width={1600} height={1100} loading="lazy" />
            </a>
          </figure>
        </div>
        <div className={s.compare}>
          <figure>
            <img src={`${ASSETS}/today2-${lang}.webp`} alt={t("Primera pantalla actual en el celular", "Current first screen on a phone")} width={1170} height={2532} />
            <figcaption>{t("Hoy", "Today")}</figcaption>
          </figure>
          <figure className={s.after}>
            <img src={`${ASSETS}/draft7-${lang}.webp`} alt={t("Primera pantalla propuesta en el celular", "Proposed first screen on a phone")} width={1170} height={2532} />
            <figcaption>{t("Propuesta", "Proposed")}</figcaption>
          </figure>
          <ol className={s.shifts}>
            {([
              [t("Un mensaje para todos", "One message for everyone"), t("Un camino para cada público", "A path for each audience")],
              [t("Mucha información a la vez", "A lot of information at once"), t("Lo esencial primero, el detalle a un clic", "Essentials first, detail one click away")],
              [t("Siete paquetes difíciles de comparar", "Seven packages that are hard to compare"), t("Tres niveles y una tabla clara", "Three levels and one clear table")],
              [t("WhatsApp para cualquier cosa", "WhatsApp for everything"), t("Una acción clara según lo que se busca", "A clear action for what you came for")],
            ] as const).map(([before, after]) => (
              <li key={before}><span>{before}</span><strong>{after}</strong></li>
            ))}
            <li className={s.more}><Unfold to="diagnostico">{t("Ver el diagnóstico completo →", "See the full audit →")}</Unfold></li>
          </ol>
        </div>
      </section>

      {/* 4 · Three audiences */}
      <section className={s.audiences} id="estrategia">
        {head(t("La estrategia", "The strategy"), t("Un festival. Tres públicos. Tres caminos claros.", "One festival. Three audiences. Three clear journeys."))}
        <div className={s.trio}>
          {([
            ["ed1-img_4163-1600", "sponsor", t("Patrocinadores", "Sponsors"), t("Descubren la oportunidad y piden una propuesta.", "Discover the opportunity and request a partnership proposal.")],
            ["ed1-img_4116-1600", "exhibit", t("Expositores", "Exhibitors"), t("Entienden el valor y solicitan su espacio.", "Understand the value and request exhibition space.")],
            ["dest-beach-aerial-s", "visit", t("Visitantes", "Visitors"), t("Exploran el festival y se registran en un paso.", "Explore the festival and register easily.")],
          ] as const).map(([img, page, who, what]) => (
            <a key={page} href={site(lang, page)} target="_blank" rel="noopener">
              <img src={photo(img)} alt="" loading="lazy" />
              <h3>{who} →</h3>
              <p>{what}</p>
            </a>
          ))}
        </div>
        <div className={s.platform}>
          <h3>{t("No es otra web. Es su plataforma de ventas.", "Not another website. Your sales platform.")}</h3>
          <p>{t("Su red abre la puerta. La web presenta. Los materiales circulan. La consulta muestra quién está interesado. Usted entra cuando vale la pena.", "Your network opens the door. The website presents. The materials travel. The enquiry shows who is interested. You step in when it is worth it.")}</p>
          <ol className={s.flow}>
            {list("Distribución|Página comercial|Exploración propia|Consulta|Conversación|Acuerdo|Pago", "Distribution|Sales page|Self-service|Enquiry|Conversation|Agreement|Payment").map((x) => <li key={x}>{x}</li>)}
          </ol>
          <Unfold to="roles">{t("Ver quién hace qué →", "See who does what →")}</Unfold>
        </div>
      </section>

      {/* 5 · Sponsorship, the central argument */}
      <section className={s.sponsor} id="patrocinio">
        {head(t("El corazón comercial", "The commercial core"), t("Que un patrocinador entienda, confíe y dé el paso", "So a sponsor understands, trusts and takes the step"), t("Usted comparte la página y ella explica, incluso a quien nunca ha oído de Las Terrenas: destino, primera edición, doce sectores, paquetes, dossier y consulta. La consulta llega con el paquete elegido.", "You share the page and it does the explaining, even to someone who has never heard of Las Terrenas: destination, first edition, twelve sectors, packages, prospectus and enquiry. The enquiry arrives with the chosen package."))}
        <ol className={s.path}>
          {list("Entiende la oportunidad|Reconoce al público|Compara opciones|Se ve en el festival|Confía|Habla con ustedes", "Understands the opportunity|Recognises the audience|Compares options|Sees itself there|Trusts|Talks to you").map((x) => <li key={x}>{x}</li>)}
        </ol>
        <div className={s.assets}>
          {([
            [`${ASSETS}/web7-sponsor-${lang}.webp`, site(lang, "sponsor"), t("Página para patrocinadores", "Sponsor landing page")],
            [`${ASSETS}/packages3-${lang}.webp`, site(lang, "sponsor", "packages"), t("Los 7 paquetes, comparados", "All 7 packages compared")],
            [`${ASSETS}/cover3-prospectus-${lang}.webp`, `${ASSETS}/prospectus-${lang}.pdf`, t("Dossier de patrocinio", "Sponsorship prospectus")],
          ] as const).map(([img, to, name]) => (
            <a key={name} href={to} target="_blank" rel="noopener">
              <img src={img} alt="" loading="lazy" />
              <strong>{name} →</strong>
            </a>
          ))}
        </div>
        <h3 className={s.sub}>{t("Cada empresa se ve dentro antes de decidir", "Each company sees itself inside before deciding")}</h3>
        <div className={s.mocks}>
          {([
            [t("TU BANCO", "YOUR BANK"), "stage"],
            [t("TU MARCA AUTO", "YOUR CAR BRAND"), "flags"],
            [t("TU HOTEL", "YOUR HOTEL"), "lounge"],
            [t("TU PROYECTO", "YOUR PROJECT"), "entrance"],
          ] as const).map(([brand, scene]) => (
            <div key={scene}><Placements lang={lang} brand={brand} only={[scene]} /></div>
          ))}
        </div>
        <div className={s.case}>
          <strong>US$12,000</strong>
          <div>
            <p>{t("Eso aporta un solo Aliado Plata adicional. Un Aliado Presentador, US$38,000.", "That is what a single additional Silver Partner brings. A Presenting Partner, US$38,000.")}</p>
            <small>{t("Precios publicados, sin ITBIS. Son ingresos, no ganancia, y ninguna venta está garantizada. La web no financia el festival por sí sola: hace más fácil el trabajo comercial que ya hacen.", "Published prices, excluding ITBIS. This is revenue, not profit, and no sale is guaranteed. A website does not fund the festival on its own: it makes your sales work easier.")}</small>
          </div>
        </div>
      </section>

      {/* 6 · One coherent system */}
      <section className={s.system}>
        {head(t("Todo conectado", "All connected"), t("Una sola marca, en cada pieza", "One brand in every piece"))}
        <div className={s.tiles}>
          {([
            [`${ASSETS}/home4-${lang}.webp`, site(lang), t("Web del festival", "Festival website"), true],
            [`${ASSETS}/web7-exhibit-${lang}.webp`, site(lang, "exhibit"), t("Expositores", "Exhibitor experience"), true],
            [`${ASSETS}/web7-visit-${lang}.webp`, site(lang, "visit"), t("Visitantes", "Visitor experience"), true],
            [`${ASSETS}/web8-queen-${lang}.webp`, site(lang, "queen"), t("Casting de la Reina", "Queen casting"), true],
            [`${ASSETS}/web8-programme-${lang}.webp`, site(lang, "programme"), t("Programa", "Programme"), true],
            [`${ASSETS}/identity3-${lang}.webp`, href(lang, "identity"), t("Identidad visual", "Visual identity"), true],
            [`${ASSETS}/cover3-summary-${lang}.webp`, `${ASSETS}/summary-${lang}.pdf`, t("Resumen de 2 páginas", "2 page summary"), true],
            [`${ASSETS}/cover3-brochure-${lang}.webp`, `${ASSETS}/brochure-${lang}.pdf`, t("Folleto de expositores", "Exhibitor brochure"), true],
          ] as const).map(([img, to, name]) => (
            <a key={name} href={to} target="_blank" rel="noopener">
              <img src={img} alt="" loading="lazy" />
              <strong>{name}</strong>
            </a>
          ))}
        </div>
        <h3 className={s.sub}>{t("Lo que la nueva web ya hace", "What the new website already does")}</h3>
        <ul className={s.functions}>
          {([
            [t("Consultas con paquete elegido", "Enquiries with the chosen package"), t("El mensaje se abre escrito en WhatsApp o correo.", "The message opens ready written in WhatsApp or email.")],
            [t("Registro de visitantes", "Visitor registration"), t("Directo a su Eventbrite y su formulario.", "Straight to your Eventbrite and your form.")],
            [t("Casting de la Reina", "Queen casting"), t("Requisitos, fechas y acceso a la inscripción oficial.", "Requirements, dates and a way into the official application.")],
            [t("Una página por público", "A page for each audience"), t("Patrocinadores, expositores y visitantes, cada una con su enlace y vista previa.", "Sponsors, exhibitors and visitors, each with its own link and preview.")],
            [t("Pensada para el celular", "Built for the phone"), t("Un botón fijo con la acción de cada página.", "A fixed button with the action of each page.")],
            [t("Seis idiomas", "Six languages"), t("Español e inglés incluidos; los demás son un borrador sin revisar.", "Spanish and English included; the others are an unproofread draft.")],
          ] as const).map(([name, text]) => (
            <li key={name}><strong>{name}</strong><span>{text}</span></li>
          ))}
        </ul>
        <p className={s.kitLink}><a className={s.button} href={href(lang, "kit")} target="_blank" rel="noopener">{t("Abrir el kit de ventas: mensajes y gráficas listas", "Open the sales kit: ready messages and graphics")}</a></p>
        <div className={s.status}>
          <p><b>{t("Ya está en borrador:", "Already drafted:")}</b> {t("web, página de patrocinio, expositores, visitantes, casting de la Reina, identidad, dossier, resumen, folleto y conceptos de ubicación.", "website, sponsor page, exhibitor and visitor pages, Queen casting, identity, prospectus, summary, brochure and placement concepts.")}</p>
          <p><b>{t("Propuesto:", "Proposed:")}</b> {t("conceptos personalizados por empresa, seguimiento de contactos y la publicación oficial.", "mockups tailored per company, lead management and the official launch.")}</p>
        </div>
      </section>

      {/* 7 · Six weeks */}
      <section className={s.plan} id="plan">
        {head(t("Seis semanas", "Six weeks"), t("Primero se publica y se envía", "Publish and send first"))}
        <ol className={s.timeline}>
          {([
            [t("7 – 13 dic", "Dec 7 – 13"), t("Aprobar, publicar y enviar a su red", "Approve, publish and send to your network")],
            [t("14 – 20 dic", "Dec 14 – 20"), t("Socios, asociaciones y primeras conversaciones", "Partners, associations and first conversations")],
            [t("21 – 27 dic", "Dec 21 – 27"), t("Feriados: seguimiento ligero y empresas locales", "Holidays: light follow-up and local businesses")],
            [t("28 dic – 3 ene", "Dec 28 – Jan 3"), t("Preparar decisiones: las empresas aprueban despacio", "Prepare decisions: companies approve slowly")],
            [t("4 – 10 ene", "Jan 4 – 10"), t("Acuerdos y pagos antes de producir", "Agreements and payments before production")],
            [t("11 – 20 ene", "Jan 11 – 20"), t("Activar lo vendido y preparar el evento", "Activate what was sold and prepare the event")],
          ] as const).map(([when, what]) => (
            <li key={when}><span>{when}</span><strong>{what}</strong></li>
          ))}
        </ol>
        <p className={s.links}>
          <Unfold to="plan-detalle">{t("Plan detallado →", "Detailed plan →")}</Unfold>
          <Unfold to="captacion">{t("A quién y cómo →", "Who and how →")}</Unfold>
          <Unfold to="alianzas">{t("Ideas de alianza →", "Partnership ideas →")}</Unfold>
        </p>
      </section>

      {/* 8 · The partnership */}
      <section className={s.partnership} id="inversion">
        {head(t("Colaboración e inversión", "Partnership and investment"), t("Su red y su visión, con una venta mejor armada", "Your network and vision, with a sharper way to sell"))}
        <div className={s.pairing}>
          <p><b>{t("Usted aporta", "You bring")}</b>{t("La visión, su red de negocios, las relaciones del sector y el conocimiento local. Las conversaciones y los acuerdos son suyos.", "The vision, your business network, industry relationships and local knowledge. The conversations and agreements are yours.")}</p>
          <p><b>{t("Well Edge Creative aporta", "Well Edge Creative brings")}</b>{t("Estructura, marca, experiencia digital, comunicación comercial y materiales de venta.", "Structure, branding, digital experience, commercial communication and sales material.")}</p>
        </div>
        <div className={s.options}>
          <article>
            <p className={s.mark}>{t("Opción A", "Option A")}</p>
            <h3>{t("Relanzamiento digital y comercial", "Digital & Commercial Relaunch")}</h3>
            <p className={s.price}>US$5,500</p>
            <p className={s.terms}>{t("Precio fijo del proyecto. Sin comisión.", "Fixed project fee. No performance fee.")}</p>
            <ul>{items("Reestructuración y rediseño de la web, en español e inglés|Refinamiento de la identidad de marca|Experiencia dedicada al patrocinio|Recorridos para expositores y visitantes|Presentación de los paquetes|Kit de ventas: mensajes, gráficas y dossiers|Mejoras para captar consultas|Preparación del lanzamiento y control de calidad", "Website restructuring and redesign, in Spanish and English|Brand identity refinement|Dedicated sponsorship experience|Exhibitor and visitor journeys|Sponsorship package presentation|Sales kit: messages, graphics and prospectuses|Lead generation improvements|Launch preparation and quality assurance")}</ul>
            <p className={s.fit}>{t("Para quien prefiere un costo totalmente previsible. El proyecto termina con el lanzamiento.", "For full cost predictability. The project ends with the launch.")}</p>
          </article>
          <article className={s.preferred}>
            <p className={s.mark}>{t("Opción B · Nuestra recomendación", "Option B · Our recommendation")}</p>
            <h3>{t("Alianza estratégica de crecimiento", "Strategic Growth Partnership")}</h3>
            <p className={s.price}>US$3,500 <span>+ 5 %</span></p>
            <p className={s.terms}>{t("Tarifa inicial del proyecto, más 5 % de los ingresos de patrocinio nuevos, acordados como elegibles y efectivamente cobrados.", "Initial project fee, plus 5% of mutually agreed, eligible, newly secured sponsorship revenue actually received.")}</p>
            <h4>{t("Entregas iniciales", "Initial deliverables")}</h4>
            <ul>{items("Optimización digital y de la marca|Experiencias para patrocinadores y expositores|Estrategia de captación de patrocinadores|Plan de acción de seis semanas|Kit de ventas y materiales de presentación|Conceptos reutilizables para visualizar a cada patrocinador", "Digital and visual brand optimisation|Sponsorship and exhibitor experiences|Sponsorship acquisition strategy|Six week commercial action plan|Sales kit and presentation materials|Reusable concepts to visualise each sponsor")}</ul>
            <h4>{t("Acompañamiento durante seis semanas", "Six weeks of ongoing support")}</h4>
            <ul>{items("Una sesión de revisión estratégica por semana, hasta 60 minutos (máximo seis)|Apoyo creativo y de comunicación comercial: hasta 2 horas por semana, sin acumular|No incluye venta directa intensiva, presentaciones individuales a patrocinadores ni gestión de publicidad pagada", "One strategic review session a week, up to 60 minutes (six at most)|Creative and commercial communication support: up to 2 hours a week, no carry-over|Not included: extensive direct sales, individual sponsor presentations or paid advertising management")}</ul>
            <p className={s.fit}>{t("Menor compromiso inicial, y una parte de nuestra remuneración depende de resultados cobrados.", "A lower initial commitment, with part of our fee tied to revenue received.")}</p>
          </article>
        </div>

        <div className={s.fine}>
          <div>
            <h3>{t("Cómo funciona el 5 %", "How the 5% works")}</h3>
            <ul>{items("Solo sobre ingresos de patrocinio nuevos, de las categorías acordadas por ambas partes por escrito, y ya cobrados. No es una parte de todos los ingresos del festival.|Antes de empezar anotamos los acuerdos y negociaciones existentes: quedan fuera.|La atribución de cada venta, el plazo y la forma de pago se acuerdan por escrito antes de comenzar.", "Only on newly secured sponsorship revenue, in categories mutually agreed in writing, once received. It is not a share of all festival revenue.|Existing agreements and negotiations are listed before we start: they are excluded.|Attribution, period and payment conditions are agreed in writing before work begins.")}</ul>
          </div>
          <div>
            <h3>{t("En ambas opciones", "In both options")}</h3>
            <ul>{items("Pago: 50 % de la tarifa del proyecto antes de cualquier trabajo adicional encargado; el resto antes del lanzamiento oficial y la entrega final de producción.|Dos rondas de cambios por entrega.|Venta directa intensiva, presentaciones individuales a patrocinadores y gestión de publicidad pagada son servicios aparte.|Publicidad, costos de terceros, impresión, video y producción van aparte.|Enviar, calificar, negociar, contratar y cobrar siguen en sus manos.|Idiomas adicionales se cotizan aparte, con revisión profesional por hablantes nativos cuando se requiera. Los que muestra el concepto son un borrador sin revisar.|Alcance y condiciones finales sujetos a acuerdo por escrito.", "Payment: 50% of the project fee before any further commissioned work; the rest before the official launch and final production handover.|Two rounds of changes per deliverable.|Extensive direct sales, individual sponsor presentations and paid advertising management are separate services.|Advertising, third party costs, print, video and production are separate.|Sending, qualifying, negotiating, contracting and collecting stay with you.|Additional languages are quoted separately, with professional native-speaker proofreading where required. Those shown in the concept are an unproofread draft.|Final scope and terms are subject to written agreement.")}</ul>
          </div>
        </div>
      </section>

      {/* 9 · The personal next step */}
      <section className={s.invite}>
        <h2>{t("Construyamos juntos la próxima etapa del festival.", "Let’s build the next chapter of the festival together.")}</h2>
        <img className={s.signLogo} src="/proposals/festival-las-terrenas/welledge-light.webp" alt="Well Edge Creative" width={900} height={326} />
        <div className={s.letter}>
          <div>
            <p>{t("Fede, usted ya reunió a un sector entero en una playa. Nuestra ambición compartida puede ser que la segunda edición se venda con la misma fuerza con la que se vive. Confío en este concepto y me gustaría desarrollarlo con usted como su socio creativo y comercial, con la opción B.", "Fede, you have already brought a whole sector together on a beach. Our shared ambition can be that the second edition sells as strongly as it feels. I believe in this concept and would like to develop it with you as your creative and commercial partner, through option B.")}</p>
            <p className={s.sign}>Jan Brunnenkant</p>
          </div>
          <div>
            <h3>{t("Esta semana", "This week")}</h3>
            <ol>{items("Treinta minutos para hablar de sus objetivos|Elegir la forma de colaborar y anotar los acuerdos existentes|Decidir a qué empresas contactar primero", "Thirty minutes on your goals|Choose how we work and list existing agreements|Decide which companies to approach first")}</ol>
            <div className={s.actions}>
              <a className={s.button} href={talk}>{t("Escribir por WhatsApp", "Message on WhatsApp")}</a>
              <a className={s.link} href={`mailto:${MAIL}?subject=${encodeURIComponent(t("Reunión sobre el festival", "Meeting about the festival"))}`}>{MAIL}</a>
            </div>
          </div>
        </div>
      </section>

      {/* 10 · Optional detail */}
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
        {chapter("plan-detalle", t("Plan de acción por semana", "Week by week action plan"), t("Entregables, responsables, indicadores y decisiones", "Deliverables, owners, indicators and decisions"),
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
    </main>
  );
}

/* eslint-disable @next/next/no-img-element */
import { ASSETS, href, pick, site, type Lang } from "../i18n";
import DesktopFrame from "../../blue-osa/phase-1/DesktopFrame";
import Placements from "./Placements";
import s from "./proposal.module.css";

// Link-only page, but the repository is public: no fees, funding figures, scenarios or company names here.
// Those live in the confidential annex that is handed over personally.
const MAIL = "jan@welledgecreative.com";
const PHONE = "4915789150323";

export default function Proposal({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const other: Lang = lang === "es" ? "en" : "es";
  const list = (es: string, en: string) => t(es, en).split("|");
  const talk = `https://wa.me/${PHONE}?text=${encodeURIComponent(t("Hola Jan, me gustaría conversar sobre la propuesta del festival.", "Hi Jan, I would like to talk about the festival proposal."))}`;
  const head = (n: string, kicker: string, title: string, lead?: string) => (
    <>
      <p className={s.kicker}>{n} · {kicker}</p>
      <h2>{title}</h2>
      {lead && <p className={s.lead}>{lead}</p>}
    </>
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

  const chapters: [string, string][] = [
    ["resumen", t("Resumen", "Summary")],
    ["web", t("La web", "Website")],
    ["alianzas", t("Alianzas", "Partnerships")],
    ["ventas", t("Ventas", "Sales")],
    ["plan", t("Seis semanas", "Six weeks")],
    ["colaboracion", t("Colaboración", "Working together")],
  ];

  const audit: [string, string, string, string][] = [
    [t("Primera pantalla", "First screen"), t("La web reúne a tres públicos en una sola página larga.", "The website brings three audiences together on one long page."), t("Cada persona tarda más en encontrar lo suyo.", "Each person takes longer to find what matters to them."), t("Fecha, lugar, entrada gratis y un camino por público.", "Date, place, free entry and one path per audience.")],
    [t("Patrocinio", "Sponsorship"), t("Siete paquetes completos, presentados uno tras otro.", "Seven complete packages, presented one after another."), t("Comparar y decidir exige más esfuerzo.", "Comparing and deciding takes more effort."), t("Tres niveles, tabla comparativa, dossier y formulario corto.", "Three levels, comparison table, prospectus and a short form.")],
    [t("Contacto", "Contact"), t("El WhatsApp es la puerta principal para todo.", "WhatsApp is the main door for everything."), t("Las consultas llegan mezcladas y son difíciles de seguir.", "Enquiries arrive mixed together and are hard to follow up."), t("Consultas por tipo, con responsable y próximo paso.", "Enquiries by type, each with an owner and a next step.")],
    [t("Perfiles de patrocinadores", "Sponsor profiles"), t("Los paquetes incluyen una página propia con foto y perfil.", "Packages include an own page with photo and profile."), t("Completar esas páginas da confianza al siguiente patrocinador.", "Completing those pages builds confidence with the next sponsor."), t("Completar los perfiles actuales y mostrarlos.", "Complete the current profiles and show them.")],
    [t("Vigencia", "Currency"), t("Hay un plazo recomendado del 30 de noviembre de 2026 que ya pasó.", "A recommended date of November 30, 2026 has passed."), t("Un decisor puede dudar de si la oferta sigue abierta.", "A decision maker may wonder whether the offer is still open."), t("Mostrar solo plazos vigentes.", "Show current deadlines only.")],
    [t("Paquete 4", "Package 4"), t("No menciona entrevista, fotos ni pases, que sí tiene el Paquete 2.", "It lists no interview, photos or passes, which Package 2 has."), t("Puede generar preguntas en la negociación.", "It can raise questions in a negotiation."), t("Confirmar el contenido exacto.", "Confirm the exact content.")],
  ];

  const value: [string, string][] = [
    [t("Logo", "Logo placement"), t("Visibilidad estratégica de marca", "Strategic brand visibility")],
    [t("Stand", "Exhibition stand"), t("Conversaciones directas", "Direct customer conversations")],
    [t("Tiempo en tarima", "Stage time"), t("Autoridad y posicionamiento", "Authority and positioning")],
    [t("Acceso VIP", "VIP access"), t("Relaciones y atención a clientes", "Relationships and client hospitality")],
    [t("Contenido y entrevistas", "Content and interviews"), t("Comunicación que dura más que el evento", "Communication that outlives the event")],
    [t("Patrocinio de una experiencia", "Experience sponsorship"), t("Interacción memorable con la marca", "Memorable brand engagement")],
    [t("Redes y web", "Social and digital"), t("Visibilidad más amplia antes y después", "Wider visibility before and after")],
    [t("Alianza a medida", "Tailored partnership"), t("Activación según objetivos concretos", "Activation built around specific goals")],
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

  const industries: [string, string, string[]][] = [
    [t("Un banco", "A bank"), t("TU BANCO", "YOUR BANK"), ["stage", "sign"]],
    [t("Una marca de autos", "A car brand"), t("TU MARCA AUTO", "YOUR CAR BRAND"), ["entrance", "flags"]],
    [t("Un grupo hotelero", "A hotel group"), t("TU HOTEL", "YOUR HOTEL"), ["lounge", "social"]],
    [t("Una desarrolladora", "A developer"), t("TU PROYECTO", "YOUR PROJECT"), ["photocall", "print"]],
  ];

  const journey: string[][] = list(
    "Identificación~Elegir empresas con motivo claro~Lista priorizada~Equipo del festival y Well Edge~Asignar responsable;Introducción personal~Abrir la puerta con confianza~Invitación breve y resumen de 2 páginas~Fede y equipo~Enviar y llamar;Página de patrocinio~Explicar el valor en minutos~Página y dossier~Well Edge~Enviar el enlace;Conversación~Entender objetivos~Guion de preguntas~Fede y equipo~Anotar objetivos;Propuesta a medida~Unir objetivo y paquete~Propuesta de 2 a 3 páginas~Well Edge, aprueba la organización~Entregar en 48 horas;Negociación~Cerrar condiciones~Condiciones publicadas~Fede~Fecha de decisión;Acuerdo~Dejarlo por escrito~Contrato~Organización~Firmar;Pago~Cobrar lo acordado~Factura y calendario~Organización~Confirmar ingreso;Activación~Cumplir y documentar~Lista de beneficios y reporte~Equipo del festival~Programar entregas",
    "Identification~Choose companies with a clear reason~Prioritised list~Festival team and Well Edge~Assign an owner;Personal introduction~Open the door with trust~Short invitation and 2 page summary~Fede and team~Send and call;Sponsorship page~Explain the value in minutes~Page and prospectus~Well Edge~Send the link;Conversation~Understand their goals~Question guide~Fede and team~Note the goals;Tailored proposal~Connect goal and package~2 to 3 page proposal~Well Edge, organiser approves~Deliver within 48 hours;Negotiation~Close the terms~Published conditions~Fede~Set a decision date;Agreement~Put it in writing~Contract~Organiser~Sign;Payment~Collect what was agreed~Invoice and schedule~Organiser~Confirm receipt;Activation~Deliver and document~Benefit checklist and report~Festival team~Schedule deliveries",
  ).join("|").split(";").map((row) => row.split("~"));

  const weeks: { when: string; name: string; goal: string; out: string; who: string; measure: string; needs: string; decide: string }[] = [
    { when: t("7 – 13 dic", "Dec 7 – 13"), name: t("Base comercial", "Commercial foundation"), goal: t("Ordenar la oferta y empezar a contactar.", "Get the offer in order and start reaching out."), out: t("Inventario de patrocinios, lista de prospectos, mensajes base, página de patrocinio, primeros contactos.", "Sponsorship inventory, prospect list, core messages, sponsor page, first contacts."), who: t("Ambos equipos", "Both teams"), measure: t("Prospectos con responsable; primeros contactos enviados.", "Prospects with an owner; first contacts sent."), needs: t("Acuerdos actuales y datos de la 1.ª edición.", "Current agreements and 1st edition data."), decide: t("Objetivo económico, alcance y modelo de colaboración.", "Financial objective, scope and collaboration model.") },
    { when: t("14 – 20 dic", "Dec 14 – 20"), name: t("Aliados principales", "Premium partners"), goal: t("Reuniones con quienes pueden liderar.", "Meetings with those who can lead."), out: t("Introducciones personales y propuestas a medida.", "Personal introductions and tailored proposals."), who: t("Fede; Well Edge prepara", "Fede; Well Edge prepares"), measure: t("Reuniones agendadas y propuestas entregadas.", "Meetings booked and proposals delivered."), needs: t("Disponibilidad de Fede.", "Fede’s availability."), decide: t("Qué categorías exclusivas se ofrecen. Condición de cancelación antes del 21 de diciembre.", "Which exclusive categories are offered. Note the December 21 cancellation date.") },
    { when: t("21 – 27 dic", "Dec 21 – 27"), name: t("Regional y local", "Regional and local"), goal: t("Sumar comercios, hoteles y expositores cercanos.", "Bring in nearby businesses, hotels and exhibitors."), out: t("Campaña local, ofertas de entrada y stands.", "Local campaign, entry level offers and stands."), who: t("Equipo del festival", "Festival team"), measure: t("Consultas, reservas y visitas.", "Enquiries, bookings and visits."), needs: t("Semana de Navidad: respuestas más lentas.", "Christmas week: slower replies."), decide: t("Quién atiende durante los feriados.", "Who covers the holidays.") },
    { when: t("28 dic – 3 ene", "Dec 28 – Jan 3"), name: t("Negociación y compromiso", "Negotiation and commitment"), goal: t("Convertir conversaciones en acuerdos.", "Turn conversations into agreements."), out: t("Seguimientos, ajustes de propuesta, contratos.", "Follow-ups, proposal adjustments, contracts."), who: t("Fede y organización", "Fede and organiser"), measure: t("Acuerdos firmados y pagos recibidos.", "Agreements signed and payments received."), needs: t("Feriados de fin de año.", "Year end holidays."), decide: t("Calendario de pago para quien confirme tarde.", "Payment schedule for late confirmations.") },
    { when: t("4 – 10 ene", "Jan 4 – 10"), name: t("Impulso final", "Final push"), goal: t("Cerrar lo abierto antes de producir.", "Close what is open before production."), out: t("Último seguimiento, inventario restante, campaña de visitantes.", "Last follow-up, remaining inventory, visitor campaign."), who: t("Ambos equipos", "Both teams"), measure: t("Saldos cobrados; registros de visitantes.", "Balances collected; visitor registrations."), needs: t("Saldo antes del 6 de enero. Plazos de imprenta por confirmar.", "Balance due before January 6. Print deadlines to be confirmed."), decide: t("Fecha límite real para materiales con logo.", "Real cut-off for branded materials.") },
    { when: t("11 – 20 ene", "Jan 11 – 20"), name: t("Activación", "Activation and readiness"), goal: t("Que cada patrocinador reciba lo prometido.", "Every sponsor gets what was promised."), out: t("Lista de entregas, piezas, horarios, plan de fotos y reporte.", "Delivery checklist, artwork, schedule, photo and report plan."), who: t("Equipo del festival", "Festival team"), measure: t("Beneficios listos por patrocinador.", "Benefits ready per sponsor."), needs: t("Logos y materiales de cada aliado.", "Each partner’s logos and files."), decide: t("Responsable en sitio por patrocinador.", "On-site owner per sponsor.") },
  ];

  const stages = list("Identificada|Contactada|Calificada|Reunión|Propuesta|Negociación|Confirmada|Pago pendiente|Pagada|Perdida", "Identified|Contacted|Qualified|Meeting|Proposal|Negotiation|Confirmed|Payment pending|Paid|Lost");

  return (
    <main className={s.page}>
      <header className={s.top}>
        <span>Well Edge Creative</span>
        <nav className={s.chapters} aria-label={t("Secciones", "Sections")}>
          {chapters.map(([id, name]) => <a key={id} href={`#${id}`}>{name}</a>)}
        </nav>
        <nav>
          <a href={href(other)} hrefLang={other} lang={other}>{other === "es" ? "Español" : "English"}</a>
          <a className={s.topButton} href={talk}>{t("Conversemos", "Let’s talk")}</a>
        </nav>
      </header>

      <section className={s.hero}>
        <div>
          <p className={s.kicker}>{t("Propuesta para Fede Busquets · 2.º Festival Internacional Inmobiliario de Las Terrenas", "A proposal for Fede Busquets · 2nd Las Terrenas International Real Estate Festival")}</p>
          <h1>{t("Más alianzas. Más oportunidades. Un festival más fuerte.", "More partnerships. More opportunity. A stronger festival.")}</h1>
          <p className={s.lead}>{t("Usted ha creado un encuentro con fecha, lugar y primera edición detrás. El siguiente paso es convertir esa visibilidad en alianzas comerciales, y empezar ahora.", "You have built a gathering with a date, a place and a first edition behind it. The next step is to turn that visibility into commercial partnerships, and to start now.")}</p>
          <div className={s.actions}>
            <a className={s.button} href={talk}>{t("Agendar una conversación", "Schedule a conversation")}</a>
            <a className={`${s.button} ${s.ghost}`} href={site(lang)}>{t("Ver la web propuesta", "See the proposed website")}</a>
          </div>
          <p className={s.small}>{t("Concepto no oficial de Well Edge Creative, pendiente de aprobación. 21 al 25 de enero de 2027, Playa Punta Popy.", "Unofficial concept by Well Edge Creative, subject to approval. January 21–25, 2027, Playa Punta Popy.")}</p>
        </div>
        <div className={s.heroLogo}>
          <img src={`${ASSETS}/logo.webp`} alt={t("Logo del festival", "Festival logo")} width={1321} height={917} />
        </div>
      </section>

      <section className={s.block} id="resumen">
        {head("01", t("Resumen ejecutivo", "Executive summary"), t("De la visibilidad a la oportunidad comercial", "Turning visibility into commercial opportunity"))}
        <div className={s.journeys}>
          <div>
            <h3>{t("Lo que ya existe", "What is already there")}</h3>
            <ol>{list("Una primera edición celebrada en mayo de 2026 con cobertura de prensa|Siete paquetes de patrocinio y stands con precios publicados|Cinco aliados, web en cuatro idiomas y registro de visitantes|Una playa y un destino difíciles de igualar", "A first edition held in May 2026 with press coverage|Seven sponsorship packages and stands with published prices|Five partners, a website in four languages and visitor registration|A beach and a destination that are hard to match").map((x) => <li key={x}>{x}</li>)}</ol>
          </div>
          <div>
            <h3>{t("Por qué ahora", "Why now")}</h3>
            <ol>{list("Quedan unas seis semanas hasta el 21 de enero|Las empresas cierran presupuestos y entran los feriados|El saldo de las reservas vence antes del 6 de enero|Imprenta y montaje necesitan logos con tiempo", "About six weeks remain until January 21|Companies are closing budgets and the holidays are coming|Booking balances are due before January 6|Print and build need logos in good time").map((x) => <li key={x}>{x}</li>)}</ol>
          </div>
          <div>
            <h3>{t("Lo que proponemos", "What we propose")}</h3>
            <ol>{list("Una iniciativa comercial de seis semanas|Una oferta de patrocinio fácil de entender y de comprar|Materiales para que usted abra conversaciones|Un seguimiento claro de cada oportunidad", "A six week commercial initiative|A sponsorship offer that is easy to understand and buy|Material that lets you open conversations|Clear follow-up of every opportunity").map((x) => <li key={x}>{x}</li>)}</ol>
          </div>
        </div>
        <p className={s.statement}>{t("Objetivos inmediatos: sumar aliados, reservar stands, atraer visitantes y dejar una marca en la que se pueda confiar. A largo plazo, una plataforma anual de inversión y estilo de vida en Samaná.", "Immediate goals: add partners, book stands, attract visitors and leave a brand people can trust. In the long run, an annual investment and lifestyle platform in Samaná.")}</p>
      </section>

      <section className={s.block} id="diagnostico">
        {head("02", t("Fortalezas y siguiente nivel", "Strengths and next level"), t("Conservar lo que funciona, quitar lo que frena", "Keep what works, remove what slows people down"), t("Revisado en festivaldelasterrenas.com el 7 de diciembre de 2026.", "Reviewed on festivaldelasterrenas.com on December 7, 2026."))}
        {table([t("Tema", "Topic"), t("Observación", "Observation"), t("Efecto en el negocio", "Business impact"), t("Mejora propuesta", "Proposed improvement")], audit.map((row) => [...row]))}
      </section>

      <section className={s.block}>
        {head("03", t("Tres públicos", "Three audiences"), t("Un festival. Tres públicos. Tres caminos. Una marca fuerte.", "One festival. Three audiences. Three clear journeys. One strong brand."))}
        <div className={s.hub}>
          <p>{t("Un festival, una marca", "One festival, one brand")}</p>
        </div>
        <div className={s.journeys}>
          {([
            [t("Patrocinadores", "Sponsors"), list("Contacto personal|Página de patrocinio|Dossier y conversación", "Personal contact|Sponsorship page|Prospectus and conversation"), t("Propuesta a medida", "Tailored proposal")],
            [t("Expositores", "Exhibitors"), list("Correo o referido|Página de stands|Comparar tamaños", "Email or referral|Stand page|Compare sizes"), t("Reserva de stand", "Stand booking")],
            [t("Visitantes", "Visitors"), list("Redes y prensa|Programa y cómo llegar|Entrada gratis", "Social and press|Programme and travel|Free entry"), t("Registro", "Registration")],
          ] as [string, string[], string][]).map(([who, steps, goal]) => (
            <div key={who}>
              <h3>{who}</h3>
              <ol>{steps.map((x) => <li key={x}>{x}</li>)}</ol>
              <p>→ {goal}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={s.live} id="web">
        <p className={s.liveTitle}>{t("04 · La web propuesta, en vivo: desplácese y haga clic aquí mismo", "04 · The proposed website, live: scroll and click right here")}</p>
        <div className={s.devices}>
          <div className={s.window}>
            <div className={s.windowBar}>
              <i /><i /><i />
              <a href={site(lang)} target="_blank" rel="noopener">{t("Abrir en pantalla completa ↗", "Open full screen ↗")}</a>
            </div>
            <DesktopFrame src={site(lang)} title={t("La web propuesta en computadora", "The proposed website on desktop")} className={s.screen} />
          </div>
          <div className={s.phone}>
            <div className={s.phoneScreen}>
              <iframe src={site(lang)} title={t("La web propuesta en el celular", "The proposed website on a phone")} loading="lazy" />
            </div>
            <a href={site(lang)} target="_blank" rel="noopener">{t("Vista celular ↗", "Phone view ↗")}</a>
          </div>
        </div>
        <ul className={s.shots}>
          {([
            ["sponsor", t("Página para patrocinadores", "Sponsor page")],
            ["exhibit", t("Expositores", "Exhibitors")],
            ["visit", t("Visitantes", "Visitors")],
          ] as const).map(([page, name]) => (
            <li key={page}>
              <a href={site(lang, page)} target="_blank" rel="noopener">
                <img src={`${ASSETS}/web3-${page}-${lang}.webp`} alt="" width={2880} height={1800} loading="lazy" />
                <strong>{name} →</strong>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className={s.compare}>
        <div>
          <p className={s.kicker}>{t("Antes y después", "Before and after")}</p>
          <h2>{t("La primera pantalla en el celular", "The first screen on a phone")}</h2>
          <p className={s.lead}>{t("Se mantienen el número de edición, el nombre, los colores, las olas y la energía caribeña. Cambian el orden, el aire y la claridad.", "The edition number, name, colours, waves and Caribbean energy stay. Order, space and clarity change.")}</p>
          <p className={s.downloads}><a href={href(lang, "identity")}>{t("Ver el sistema de marca →", "See the brand system →")}</a></p>
        </div>
        <figure>
          <img src={`${ASSETS}/today2-${lang}.webp`} alt={t("Primera pantalla actual", "Current first screen")} width={1170} height={2532} />
          <figcaption>{t("Hoy", "Today")}</figcaption>
        </figure>
        <figure>
          <img src={`${ASSETS}/draft3-${lang}.webp`} alt={t("Primera pantalla propuesta", "Proposed first screen")} width={1170} height={2532} />
          <figcaption>{t("Propuesta", "Proposed")}</figcaption>
        </figure>
      </section>

      <section className={s.block} id="alianzas">
        {head("05", t("El valor para un patrocinador", "What a sponsor gets"), t("Vender resultados de negocio, no solo logos", "Sell business value, not just logos"), t("Sin prometer ventas, contactos ni alcance que no se puedan medir.", "Without promising sales, leads or reach that cannot be measured."))}
        <ul className={s.values}>
          {value.map(([item, meaning]) => <li key={item}><span>{item}</span><strong>{meaning}</strong></li>)}
        </ul>
        <h3 className={s.sub}>{t("Alianzas con nombre propio, por validar", "Named partnerships, to be validated")}</h3>
        <p className={s.small}>{t("Ideas para conversar. Ninguna está vendida, aprobada ni reservada; los siete paquetes actuales se mantienen.", "Ideas to discuss. None is sold, approved or reserved; the seven current packages stay.")}</p>
        <div className={s.folds}>
          {concepts.map(([name, industry, audience, activation, brand, goal]) => (
            <details key={name}>
              <summary>{name}</summary>
              <dl>
                <dt>{t("Sectores", "Industries")}</dt><dd>{industry}</dd>
                <dt>{t("Público", "Audience")}</dt><dd>{audience}</dd>
                <dt>{t("Activación", "Activation")}</dt><dd>{activation}</dd>
                <dt>{t("Valor de marca", "Brand value")}</dt><dd>{brand}</dd>
                <dt>{t("Objetivo", "Business goal")}</dt><dd>{goal}</dd>
              </dl>
            </details>
          ))}
        </div>
        <h3 className={s.sub}>{t("Que cada empresa se vea dentro del festival", "Let each company see itself at the festival")}</h3>
        <div className={s.industries}>
          {industries.map(([who, brand, only]) => (
            <div key={who}>
              <h4>{who}</h4>
              <Placements lang={lang} brand={brand} only={only} />
            </div>
          ))}
        </div>
        <p className={s.small}>{t("Ilustraciones de concepto sobre fotos, no instalaciones reales.", "Concept illustrations over photos, not real installations.")}</p>
      </section>

      <section className={s.block}>
        {head("06", t("Materiales de venta", "Sales material"), t("Listos para enviar", "Ready to send"))}
        <ul className={s.needs}>
          <li><a href={`${ASSETS}/summary-${lang}.pdf`}>{t("Resumen ejecutivo para el primer contacto (PDF) →", "Executive summary for first outreach (PDF) →")}</a></li>
          <li><a href={`${ASSETS}/prospectus-${lang}.pdf`}>{t("Dossier de patrocinio completo (PDF) →", "Full sponsorship prospectus (PDF) →")}</a></li>
          <li><a href={`${ASSETS}/brochure-${lang}.pdf`}>{t("Folleto de expositores (PDF) →", "Exhibitor brochure (PDF) →")}</a></li>
          <li><a href={site(lang, "sponsor")}>{t("Página para patrocinadores →", "Sponsor landing page →")}</a></li>
        </ul>
        <h3 className={s.sub}>{t("Pruebas que conviene reunir", "Evidence worth collecting")}</h3>
        <p className={s.lead}>{t("Asistencia real de la 1.ª edición, fotos y video en alta resolución, citas autorizadas, alcance en redes y resultados de expositores. Se separa siempre lo histórico, lo confirmado, lo proyectado y lo propuesto. Después del evento, cada patrocinador recibe un reporte de impacto: es la mejor venta para la 3.ª edición.", "Real attendance from the 1st edition, high resolution photos and video, approved quotes, social reach and exhibitor results. What is historical, confirmed, projected and proposed is always kept apart. After the event each sponsor receives an impact report: the best sales tool for the 3rd edition.")}</p>
      </section>

      <section className={s.block} id="ventas">
        {head("07", t("Captación de patrocinadores", "Sponsor acquisition"), t("Las ventas grandes empiezan con una introducción", "Large deals start with an introduction"), t("Su red es la ventaja principal: presentaciones personales, aliados anteriores y relaciones locales. Preparamos la invitación, el guion para un video corto del fundador y propuestas a medida.", "Your network is the main advantage: personal introductions, previous partners and local relationships. We prepare the invitation, a script for a short founder video and tailored presentations."))}
        <div className={s.journeys}>
          <div>
            <h3>{t("A quién", "Who")}</h3>
            <ol>{list("Banca, seguros y pagos|Inmobiliaria, construcción y materiales|Turismo y hotelería|Movilidad, energía y conectividad|Consumo y estilo de vida|Comercios de Las Terrenas y Samaná", "Banking, insurance and payments|Real estate, construction and materials|Tourism and hospitality|Mobility, energy and connectivity|Consumer and lifestyle|Businesses in Las Terrenas and Samaná").map((x) => <li key={x}>{x}</li>)}</ol>
          </div>
          <div>
            <h3>{t("En qué orden", "In what order")}</h3>
            <ol>{list("Hay un contacto personal|El público del festival le interesa|Opera o crece en Samaná|Puede decidir antes de enero|El tamaño del paquete le corresponde", "There is a personal contact|The festival audience matters to them|They operate or grow in Samaná|They can decide before January|The package size fits them").map((x) => <li key={x}>{x}</li>)}</ol>
          </div>
          <div>
            <h3>{t("Después de una consulta", "After an enquiry")}</h3>
            <ol>{list("Llega a una persona, no a un buzón|Respuesta en un día laborable (por acordar)|Conversación corta sobre objetivos|Propuesta escrita|Disponibilidad y pago por escrito", "It reaches a person, not a mailbox|Reply within one working day (to be agreed)|A short conversation about goals|A written proposal|Availability and payment in writing").map((x) => <li key={x}>{x}</li>)}</ol>
          </div>
        </div>
        <p className={s.small}>{t("La lista priorizada de empresas se entrega aparte, en el anexo confidencial.", "The prioritised company list is delivered separately, in the confidential annex.")}</p>
        <h3 className={s.sub}>{t("El recorrido de cada venta", "The path of every sale")}</h3>
        {table([t("Etapa", "Stage"), t("Objetivo", "Objective"), t("Material", "Material"), t("Responsable", "Owner"), t("Próximo paso", "Next action")], journey)}
      </section>

      <section className={s.block} id="plan">
        {head("08", t("Plan de seis semanas", "Six week plan"), t("El contacto empieza la primera semana", "Outreach starts in week one"), t("Calendario si arrancamos la semana del 7 de diciembre. Toque cada semana para ver el detalle.", "Calendar if we start the week of December 7. Tap a week for the detail."))}
        <div className={s.weeks}>
          {weeks.map((w, i) => (
            <details key={w.when} open={i === 0}>
              <summary><span>{t("Semana", "Week")} {i + 1} · {w.when}</span><strong>{w.name}</strong><em>{w.goal}</em></summary>
              <dl>
                <dt>{t("Entregables", "Deliverables")}</dt><dd>{w.out}</dd>
                <dt>{t("Responsable", "Responsible")}</dt><dd>{w.who}</dd>
                <dt>{t("Indicadores", "Indicators")}</dt><dd>{w.measure}</dd>
                <dt>{t("Depende de", "Depends on")}</dt><dd>{w.needs}</dd>
                <dt>{t("Decisión clave", "Key decision")}</dt><dd>{w.decide}</dd>
              </dl>
            </details>
          ))}
        </div>
      </section>

      <section className={s.block}>
        {head("09", t("Gestión y reportes", "Management and reporting"), t("Un tablero simple para decidir cada semana", "One simple board to decide every week"), t("En una hoja compartida o en su CRM actual. Sin construir un sistema nuevo antes del evento.", "In a shared sheet or your current CRM. No new system to build before the event."))}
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
      </section>

      <section className={s.block}>
        {head("10", t("Roles", "Roles"), t("Cada parte hace lo que mejor sabe", "Each side does what it does best"))}
        <div className={s.roles}>
          <div>
            <h3>{t("Usted y su equipo", "You and your team")}</h3>
            <ol>{list("Visión y relaciones|Conocimiento local y acceso|Autoridad comercial, conversaciones de venta y negociación|Contratos, cobros y entrega del festival", "Vision and relationships|Local knowledge and access|Commercial authority, sales conversations and negotiation|Contracts, collection and festival delivery").map((x) => <li key={x}>{x}</li>)}</ol>
          </div>
          <div>
            <h3>Well Edge Creative</h3>
            <ol>{list("Estructura y dirección creativa|Presentación, web y comunicación|Materiales de venta y conceptos de patrocinio|Conversión y apoyo en reportes", "Structure and creative direction|Presentation, website and communication|Sales material and partnership concepts|Conversion and reporting support").map((x) => <li key={x}>{x}</li>)}</ol>
          </div>
        </div>
        <p className={s.small}>{t("Well Edge Creative no controla el resultado de las ventas y no lo garantiza.", "Well Edge Creative does not control sales results and does not guarantee them.")}</p>
      </section>

      <section className={s.block} id="colaboracion">
        {head("11", t("Colaboración", "Working together"), t("Dos formas claras de trabajar juntos", "Two clear ways to work together"), t("Cifras, escenarios de ingresos y condiciones están en el anexo confidencial que le entregamos personalmente.", "Fees, revenue scenarios and terms are in the confidential annex we hand you personally."))}
        <div className={s.models}>
          <div>
            <h3>{t("A · Proyecto con precio fijo", "A · Fixed fee project")}</h3>
            <p>{t("Entregables, responsabilidades, hitos y aprobaciones definidos. Se sabe desde el inicio qué se recibe y cuánto cuesta.", "Defined deliverables, responsibilities, milestones and approvals. You know from the start what you get and what it costs.")}</p>
          </div>
          <div>
            <h3>{t("B · Base inicial y componente por resultado", "B · Initial fee and success component")}</h3>
            <p>{t("Un pago inicial menor para seis semanas de apoyo delimitado, más un porcentaje solo sobre ingresos nuevos, acordados y efectivamente cobrados. Lo que ya está en conversación queda excluido por escrito antes de empezar.", "A smaller initial fee for six weeks of defined support, plus a percentage only on new, agreed revenue that has actually been received. What is already under discussion is excluded in writing before we start.")}</p>
          </div>
        </div>
        <p className={s.small}>{t("También es posible una primera fase pequeña (página de patrocinio y resumen) antes de decidir. En ambos casos el alcance es limitado y se define por escrito.", "A small first phase (sponsor page and summary) is also possible before deciding. In both cases scope is limited and written down.")}</p>
      </section>

      <section className={`${s.block} ${s.end}`}>
        {head("12", t("Siguientes pasos", "Next steps"), t("Una conversación para empezar", "One conversation to begin"))}
        <ol className={s.steps}>
          {list("Reunión de alineación|Confirmar objetivos|Revisar acuerdos y contactos en curso|Aprobar modelo y alcance|Pago inicial|Activar el plan", "Alignment meeting|Confirm objectives|Review agreements and open contacts|Approve model and scope|Initial payment|Activate the plan").map((x) => <li key={x}>{x}</li>)}
        </ol>
        <div className={s.actions}>
          <a className={s.button} href={talk}>{t("Escribir por WhatsApp", "Message on WhatsApp")}</a>
          <a className={`${s.button} ${s.ghost}`} href={`mailto:${MAIL}?subject=${encodeURIComponent(t("Reunión sobre el festival", "Meeting about the festival"))}`}>{MAIL}</a>
        </div>
        <p className={s.small}>Jan Brunnenkant · Well Edge Creative</p>
      </section>
    </main>
  );
}

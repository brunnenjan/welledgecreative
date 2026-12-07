/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import { shot } from "../data";
import { ASSETS, href, photo, pick, site, type Lang } from "../i18n";
import Gallery from "./Gallery";
import Placements from "./Placements";
import Showcase, { Unfold } from "./Showcase";
import s from "./proposal.module.css";

// Show first, explain second, sell third. Link-only page, but the repository is public: the two fee
// options are shown on purpose; funding figures, scenarios and company names stay in the private annex.
const MAIL = "jan@welledgecreative.com";
const PHONE = "4915789150323";

export default function Proposal({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const other: Lang = lang === "es" ? "en" : "es";
  const list = (es: string, en: string) => t(es, en).split("|");
  const items = (es: string, en: string) => list(es, en).map((x) => <li key={x}>{x}</li>);
  const talk = `https://wa.me/${PHONE}?text=${encodeURIComponent(t("Hola Jan, me gustaría conversar sobre la propuesta del festival.", "Hi Jan, I would like to talk about the festival proposal."))}`;
  const head = (title: string, lead?: string) => (
    <header className={s.head}>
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


  const nav: [string, string][] = [
    ["web", t("La web", "Website")],
    ["cambio", t("El cambio", "The change")],
    ["patrocinio", t("Patrocinio", "Sponsorship")],
    ["plan", t("Seis semanas", "Six weeks")],
    ["inversion", t("Inversión", "Investment")],
    ["anexo", t("Detalle", "Detail")],
  ];

  return (
    <main className={s.page}>
      <header className={s.top}>
        <span>Well Edge Creative</span>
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
        <div className={s.heroText}>
          <img className={s.heroLogo} src={`${ASSETS}/logo.webp`} alt={t("Logo del festival", "Festival logo")} width={1321} height={917} />
          <p className={s.salute}>{t("Estimado Fede:", "Dear Fede,")}</p>
          <h1>{t("Más alianzas. Más oportunidades. Un festival más fuerte.", "More partnerships. More opportunity. A stronger festival.")}</h1>
          <p className={s.intro}>{t("Una nueva experiencia digital diseñada para atraer patrocinadores, generar oportunidades comerciales y elevar la imagen del Festival Internacional Inmobiliario de Las Terrenas.", "A new digital experience designed to attract sponsors, create commercial opportunities and elevate the image of the Las Terrenas International Real Estate Festival.")}</p>
          <div className={s.actions}>
            <a className={s.button} href="#web">{t("Descubra la nueva web", "Discover the new website")}</a>
            <a className={s.link} href="#estrategia">{t("Explore la estrategia", "Explore the strategy")}</a>
          </div>
        </div>
        <figure className={s.heroPhoto}>
          <img src={photo("hero-aerea-1-1600")} alt={t("La costa de Las Terrenas desde el aire", "The coast of Las Terrenas from above")} />
        </figure>
      </section>

      {/* 2 · The website itself */}
      <section className={s.stage} id="web">
        <div className={s.stageHead}>
          <h2>{t("Su festival, presentado de nuevo.", "Your festival, presented anew.")}</h2>
          <p>{t("Es interactiva: desplácese, haga clic, cambie de público. Concepto no oficial, pendiente de su aprobación.", "It is interactive: scroll, click, switch audience. An unofficial concept, subject to your approval.")}</p>
        </div>
        <Showcase lang={lang} />
      </section>

      {/* 3 · Before and after, with the four commercial challenges */}
      <section id="cambio">
        {head(t("El mismo festival, mucho más claro", "The same festival, far clearer"))}
        <div className={s.compare}>
          <figure>
            <img src={`${ASSETS}/today2-${lang}.webp`} alt={t("Primera pantalla actual en el celular", "Current first screen on a phone")} width={1170} height={2532} />
            <figcaption>{t("Hoy", "Today")}</figcaption>
          </figure>
          <figure>
            <img src={`${ASSETS}/draft4-${lang}.webp`} alt={t("Primera pantalla propuesta en el celular", "Proposed first screen on a phone")} width={1170} height={2532} />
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
            <li><Unfold to="diagnostico">{t("Ver el diagnóstico completo →", "See the full audit →")}</Unfold></li>
          </ol>
        </div>
      </section>

      {/* 4 · Three audiences */}
      <section className={s.audiences} id="estrategia">
        {head(t("Un festival. Tres públicos. Tres caminos claros.", "One festival. Three audiences. Three clear journeys."))}
        <div className={s.trio}>
          {([
            [shot("img_4163"), "sponsor", t("Patrocinadores", "Sponsors"), t("Descubren la oportunidad y piden una propuesta.", "Discover the opportunity and request a partnership proposal.")],
            [shot("img_4116"), "exhibit", t("Expositores", "Exhibitors"), t("Entienden el valor y solicitan su espacio.", "Understand the value and request exhibition space.")],
            [photo("beach-sail"), "visit", t("Visitantes", "Visitors"), t("Exploran el festival y se registran en un paso.", "Explore the festival and register easily.")],
          ] as const).map(([img, page, who, what]) => (
            <a key={page} href={site(lang, page)} target="_blank" rel="noopener">
              <img src={img} alt="" loading="lazy" />
              <h3>{who} →</h3>
              <p>{what}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Evidence: real photographs of the first edition */}
      <div className={s.evidence}>
        <p>{t("Esto ya ocurrió. Fotos de la primera edición, mayo de 2026.", "This has already happened. Photos from the first edition, May 2026.")}</p>
        <Gallery lang={lang} className={s.band} pick={["img_4313", "img_3485", "img_4366", "img_4071", "img_3626"]} />
      </div>

      {/* 5 · Sponsorship, the central argument */}
      <section id="patrocinio">
        {head(t("Que un patrocinador entienda, confíe y dé el paso", "So a sponsor understands, trusts and takes the step"))}
        <ol className={s.path}>
          {list("Entiende la oportunidad|Reconoce al público|Compara opciones|Se ve en el festival|Confía|Habla con ustedes", "Understands the opportunity|Recognises the audience|Compares options|Sees itself there|Trusts|Talks to you").map((x) => <li key={x}>{x}</li>)}
        </ol>
        <div className={s.assets}>
          {([
            [`${ASSETS}/web4-sponsor-${lang}.webp`, site(lang, "sponsor"), t("Página para patrocinadores", "Sponsor landing page")],
            [`${ASSETS}/packages-${lang}.webp`, site(lang, "sponsor", "packages"), t("Los 7 paquetes, comparados", "All 7 packages compared")],
            [`${ASSETS}/cover-prospectus-${lang}.webp`, `${ASSETS}/prospectus-${lang}.pdf`, t("Dossier de patrocinio", "Sponsorship prospectus")],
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
      </section>

      {/* 6 · Identity and materials */}
      <section className={s.system}>
        {head(t("Una sola marca, en cada pieza", "One brand in every piece"), t("Ya en borrador: web, patrocinio, expositores, visitantes, identidad, dossier, resumen, folleto y conceptos de ubicación. Por hacer, si colaboramos: conceptos por empresa, seguimiento de contactos y publicación oficial.", "Already drafted: website, sponsorship, exhibitor and visitor pages, identity, prospectus, summary, brochure and placement concepts. Still to do if we work together: concepts per company, lead follow-up and the official launch."))}
        <div className={s.tiles}>
          {([
            [`${ASSETS}/home-${lang}.webp`, site(lang), t("Web del festival", "Festival website")],
            [`${ASSETS}/identity-${lang}.webp`, href(lang, "identity"), t("Identidad visual", "Visual identity")],
            [`${ASSETS}/web4-exhibit-${lang}.webp`, site(lang, "exhibit"), t("Expositores", "Exhibitor experience")],
            [`${ASSETS}/web4-visit-${lang}.webp`, site(lang, "visit"), t("Visitantes", "Visitor experience")],
            [`${ASSETS}/cover-summary-${lang}.webp`, `${ASSETS}/summary-${lang}.pdf`, t("Resumen de 2 páginas", "2 page summary")],
            [`${ASSETS}/cover-brochure-${lang}.webp`, `${ASSETS}/brochure-${lang}.pdf`, t("Folleto de expositores", "Exhibitor brochure")],
          ] as const).map(([img, to, name]) => (
            <a key={name} href={to} target="_blank" rel="noopener">
              <img src={img} alt="" loading="lazy" />
              <strong>{name}</strong>
            </a>
          ))}
        </div>
      </section>

      {/* 7 · Six weeks */}
      <section className={s.plan} id="plan">
        {head(t("Seis semanas. El contacto empieza ya.", "Six weeks. Outreach starts now."))}
        <ol className={s.timeline}>
          {([
            [t("7 – 13 dic", "Dec 7 – 13"), t("Preparar y activar sus contactos", "Prepare and activate your contacts")],
            [t("14 – 20 dic", "Dec 14 – 20"), t("Aliados principales", "Premium partners")],
            [t("21 – 27 dic", "Dec 21 – 27"), t("Empresas de la región", "Regional and local businesses")],
            [t("28 dic – 3 ene", "Dec 28 – Jan 3"), t("Negociar y comprometer", "Negotiate and commit")],
            [t("4 – 10 ene", "Jan 4 – 10"), t("Cierre de patrocinios y stands", "Final sponsors and exhibitors")],
            [t("11 – 20 ene", "Jan 11 – 20"), t("Activar y estar listos", "Activate and get ready")],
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
      <section className={s.partnership} id="colaboracion">
        {head(t("Su red y su visión, con una venta mejor armada", "Your network and vision, with a sharper way to sell"))}
        <div className={s.pairing}>
          <div>
            <h3>{t("Usted aporta", "You bring")}</h3>
            <p>{t("La red de negocios, la experiencia, las relaciones del sector, el conocimiento local y la visión del festival. Las conversaciones y los acuerdos son suyos.", "The business network, experience, industry relationships, local knowledge and the vision for the festival. The conversations and agreements are yours.")}</p>
          </div>
          <div>
            <h3>{t("Well Edge Creative aporta", "Well Edge Creative brings")}</h3>
            <p>{t("Como socio estratégico: posicionamiento, dirección creativa, marca, la nueva web, comunicación comercial, materiales de venta, conversión y orientación de campaña.", "As a strategic partner: positioning, creative direction, brand, the new website, commercial communication, sales enablement, conversion and campaign guidance.")}</p>
          </div>
        </div>
      </section>

      {/* 9 · Investment */}
      <section className={s.investment} id="inversion">
        {head(t("La inversión", "The investment"))}
        <div className={s.logic}>
          <strong>US$12,000</strong>
          <div>
            <p>{t("Eso aporta un solo Aliado Plata adicional, más que cualquiera de las dos inversiones iniciales. Una plataforma comercial profesional puede reforzar la eficacia de las relaciones de venta que ustedes ya tienen y ayudar a cada posible aliado a decidir bien informado.", "That is what one additional Silver Partner brings, more than either initial investment. A professional commercial platform can strengthen the effectiveness of your existing sales relationships and help potential partners make informed decisions.")}</p>
            <small>{t("Precio publicado, sin ITBIS. Son ingresos, no ganancia, y ninguna venta está garantizada.", "Published price, excluding ITBIS. This is revenue, not profit, and no sale is guaranteed.")}</small>
          </div>
        </div>

        <div className={s.options}>
          <article>
            <p className={s.mark}>{t("Opción A", "Option A")}</p>
            <h3>{t("Relanzamiento digital y comercial", "Digital & Commercial Relaunch")}</h3>
            <p className={s.price}>US$5,500</p>
            <p className={s.terms}>{t("Precio fijo del proyecto. Sin comisión.", "Fixed project fee. No performance fee.")}</p>
            <ul>{items("Reestructuración y rediseño de la web, en español e inglés|Refinamiento de la identidad de marca|Experiencia dedicada al patrocinio|Recorridos para expositores y visitantes|Presentación de los paquetes|Materiales de venta|Mejoras para captar consultas|Preparación del lanzamiento y control de calidad", "Website restructuring and redesign, in Spanish and English|Brand identity refinement|Dedicated sponsorship experience|Exhibitor and visitor journeys|Sponsorship package presentation|Sales materials|Lead generation improvements|Launch preparation and quality assurance")}</ul>
            <p className={s.fit}>{t("Para quien prefiere un costo totalmente previsible. El proyecto termina con el lanzamiento.", "For full cost predictability. The project ends with the launch.")}</p>
          </article>
          <article className={s.preferred}>
            <p className={s.mark}>{t("Opción B · Nuestra recomendación", "Option B · Our recommendation")}</p>
            <h3>{t("Alianza estratégica de crecimiento", "Strategic Growth Partnership")}</h3>
            <p className={s.price}>US$2,500 <span>+ 3 %</span></p>
            <p className={s.terms}>{t("Inversión inicial, más 3 % sobre ingresos nuevos elegibles y efectivamente cobrados.", "Initial investment, plus 3% on eligible new revenue actually received.")}</p>
            <h4>{t("Entregas iniciales", "Initial deliverables")}</h4>
            <ul>{items("Optimización digital y de la marca|Experiencias para patrocinadores y expositores|Estrategia de captación de patrocinadores|Plan de acción de seis semanas|Materiales de presentación|Conceptos reutilizables para visualizar a cada patrocinador", "Digital and visual brand optimisation|Sponsorship and exhibitor experiences|Sponsorship acquisition strategy|Six week commercial action plan|Presentation materials|Reusable concepts to visualise each sponsor")}</ul>
            <h4>{t("Acompañamiento durante seis semanas", "Six weeks of ongoing support")}</h4>
            <ul>{items("Una sesión de revisión estratégica por semana|Apoyo creativo y de comunicación comercial, con alcance limitado", "One strategic review session a week|Creative and commercial communication support, limited in scope")}</ul>
            <p className={s.fit}>{t("Menor compromiso inicial, y una parte de nuestra remuneración depende de resultados cobrados.", "A lower initial commitment, with part of our fee tied to revenue received.")}</p>
          </article>
        </div>

        <div className={s.fine}>
          <div>
            <h3>{t("Cómo funciona el 3 %", "How the 3% works")}</h3>
            <ul>{items("Solo sobre ingresos nuevos, de las categorías definidas por escrito, y ya cobrados. No es una parte de todos los ingresos del festival.|Antes de empezar anotamos los acuerdos y negociaciones existentes: quedan fuera.|La atribución de cada venta, el plazo y la forma de pago se acuerdan por escrito antes de comenzar.", "Only on new revenue, in categories defined in writing, once received. It is not a share of all festival revenue.|Existing agreements and negotiations are listed before we start: they are excluded.|Attribution, period and payment conditions are agreed in writing before work begins.")}</ul>
          </div>
          <div>
            <h3>{t("En ambas opciones", "In both options")}</h3>
            <ul>{items("Dos rondas de cambios por entrega.|No incluyen publicidad pagada, impresión, video ni producción en el evento.|La negociación, los contratos y el cobro siguen en sus manos.|Alcance y condiciones finales sujetos a acuerdo por escrito.", "Two rounds of changes per deliverable.|Paid advertising, printing, video and on site production are not included.|Negotiation, contracts and collection stay with you.|Final scope and terms are subject to written agreement.")}</ul>
          </div>
        </div>
      </section>

      {/* 10 · The personal next step */}
      <section className={s.invite}>
        <h2>{t("Construyamos juntos la próxima etapa del festival.", "Let’s build the next chapter of the festival together.")}</h2>
        <div className={s.letter}>
          <div>
            <p>{t("Fede, usted ya reunió a un sector entero en una playa. Nuestra ambición compartida puede ser que la segunda edición se venda con la misma fuerza con la que se vive. Confío en este concepto y me gustaría desarrollarlo con usted como su socio creativo y comercial, con la opción B.", "Fede, you have already brought a whole sector together on a beach. Our shared ambition can be that the second edition sells as strongly as it feels. I believe in this concept and would like to develop it with you as your creative and commercial partner, through option B.")}</p>
            <p className={s.sign}>Jan Brunnenkant<br />Well Edge Creative</p>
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
        {head(t("El detalle, cuando lo necesite", "The detail, when you need it"))}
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

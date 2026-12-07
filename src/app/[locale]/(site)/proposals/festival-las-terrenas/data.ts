/**
 * The organiser's own facts, prices and benefits, read on festivaldelasterrenas.com (ES and EN)
 * on 7 December 2026. Package names are a proposal; the benefits are theirs and unchanged.
 */
import { photo, sponsorLogo, type Pair } from "./i18n";

export const CONTACT = {
  queenApply: "https://festivaldelasterrenas.com/reina.html#inscripcion",
  queenCandidates: "https://festivaldelasterrenas.com/reina.html#candidatas",
  queenWhatsapp: "https://wa.me/18299770305?text=REINA",
  whatsapp: "18299081444",
  phone: "+1 (829) 908-1444",
  phone2: "+1 (849) 258-2837",
  email: "info@festivaldelasterrenas.com",
  instagram: "https://www.instagram.com/festivaldelasterrenas/",
  facebook:
    "https://www.facebook.com/events/playa-punta-popi/2%C2%BA-festival-internacional-inmobiliario-de-las-terrenas/1555459592949212/",
  eventbrite:
    "https://www.eventbrite.com/e/entradas-2o-festival-internacional-inmobiliario-de-las-terrenas-1994144625255",
  registerEs: "https://festivaldelasterrenas.com/inscripcion.html",
  registerEn: "https://festivaldelasterrenas.com/en/inscripcion.html",
  privacy: "https://festivaldelasterrenas.com/privacidad.html",
  map: "https://www.google.com/maps/place/Playa+Punta+Popy/@19.3265358,-69.5285057,16z",
};

export const wa = (text: string) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

export const PARTNERS = [
  { name: "Fede Real Estate", src: photo("logo-fede-300") },
  { name: "La Bahía Excursiones Samaná", src: sponsorLogo("la-bahia-excursiones-samana") },
  { name: "The Sweet Pâtisserie", src: sponsorLogo("the-sweet-patisserie") },
  { name: "Grupo Viamar", src: sponsorLogo("grupo-viamar") },
  { name: "AEI", src: sponsorLogo("aei") },
];

export type Package = {
  n: number;
  name: Pair;
  price: string;
  line: Pair;
  items: readonly Pair[];
};

export const BASE_BENEFITS: Pair[] = [
  ["Logo en el apartado de patrocinadores de la web", "Logo in the sponsors section of the website"],
  ["Página propia en la web con foto del CEO, logo y presentación de la empresa", "Your own page on the website with the CEO’s photo, logo and company profile"],
  ["Presencia en las redes del Festival: Instagram, Facebook, TikTok y YouTube", "Presence on the Festival’s social media: Instagram, Facebook, TikTok and YouTube"],
  ["Presencia en Google Maps con 6 fotografías de tu negocio", "Presence on Google Maps with 6 photos of your business"],
];

export const PACKAGES: Package[] = [
  {
    n: 1, name: ["Aliado Comunitario", "Community Partner"], price: "US$1,000",
    line: ["Para marcas y negocios locales que quieren darse a conocer.", "For local brands and businesses that want to get known."],
    items: [
      ["Post de bienvenida en las redes del Festival presentando tu marca", "Welcome post on the Festival’s social media introducing your brand"],
      ["Reel colaborativo publicado en tu cuenta y en la del Festival", "Collaborative reel posted on your account and the Festival’s"],
      ["Historias con etiqueta a tu cuenta antes y durante el Festival", "Stories tagging your account before and during the Festival"],
      ["Sorteo en redes patrocinado por tu marca", "Social media giveaway sponsored by your brand"],
      ["Logo en el programa oficial", "Logo in the official programme"],
      ["Presencia en los estados de WhatsApp", "Presence in WhatsApp statuses"],
      ["Logo en el photocall de entrada", "Logo on the entrance photocall"],
      ["3 anuncios en pantalla (máx. 1 min)", "3 screen ads (max. 1 min)"],
      ["1 mención diaria del presentador", "1 daily mention by the host"],
      ["2 pases al Festival", "2 passes to the Festival"],
      ["Diploma de patrocinador oficial", "Official sponsor certificate"],
    ],
  },
  {
    n: 2, name: ["Aliado Oficial", "Official Partner"], price: "US$3,000",
    line: ["Para empresas que quieren llevarse contenido profesional.", "For companies that want professional content for their brand."],
    items: [
      ["Todo lo del Paquete 1", "Everything in Package 1"],
      ["Reels colaborativos con el Festival", "Collaborative reels with the Festival"],
      ["Mini entrevista en video grabada en el estudio del Festival", "Short video interview recorded in the Festival studio"],
      ["Fotos profesionales de tu marca en el Festival para tus redes", "Professional photos of your brand at the Festival for your social media"],
      ["Mención en la nota de prensa", "Mention in the press release"],
      ["Logo destacado en el photocall", "Featured logo on the photocall"],
      ["Logo en el estudio de grabación", "Logo in the recording studio"],
      ["6 anuncios en pantalla (máx. 1 min)", "6 screen ads (max. 1 min)"],
      ["2 menciones diarias del presentador", "2 daily mentions by the host"],
      ["Menciones por megafonía en los catamaranes", "PA mentions on the catamarans"],
      ["4 pases al Festival", "4 passes to the Festival"],
    ],
  },
  {
    n: 3, name: ["Aliado Bronce", "Bronze Partner"], price: "US$6,000",
    line: ["Más exposición durante todo el Festival.", "Broader exposure throughout the Festival."],
    items: [
      ["Todo lo del Paquete 2", "Everything in Package 2"],
      ["Logo en el set de prensa, fondo de las transmisiones en vivo", "Logo on the press set, the backdrop of the live broadcasts"],
      ["10 anuncios en pantalla (máx. 1 min)", "10 screen ads (max. 1 min)"],
      ["3 menciones diarias del presentador", "3 daily mentions by the host"],
      ["Menciones en la salida de cada competición", "Mentions at the start of every competition"],
    ],
  },
  {
    n: 4, name: ["Aliado Plata", "Silver Partner"], price: "US$12,000",
    line: ["Tu logo en las fotos, la pantalla y los anuncios.", "Your logo on the photos, the screen and the ads."],
    items: [
      ["Lo incluido en todos los paquetes", "Everything included in all packages"],
      ["Presencia en los estados de WhatsApp del presidente del comité y del equipo organizador", "Presence in the WhatsApp statuses of the committee president and the organising team"],
      ["Logo en el photocall de entrada, donde se hacen todas las fotos", "Logo on the entrance photocall, where every photo is taken"],
      ["Logo en el estudio de grabación", "Logo in the recording studio"],
      ["Logo en el set de prensa, fondo de las transmisiones en vivo", "Logo on the press set, the backdrop of the live broadcasts"],
      ["Hasta 20 anuncios o reportajes en pantalla (máx. 1 min)", "Up to 20 screen ads or features (max. 1 min)"],
      ["5 menciones diarias del presentador o la maestra de ceremonias", "5 daily mentions by the host or the master of ceremonies"],
      ["Menciones por megafonía en los catamaranes de las excursiones a la playa", "PA mentions on the beach excursion catamarans"],
      ["Menciones en la salida de cada competición", "Mentions at the start of every competition"],
    ],
  },
  {
    n: 5, name: ["Aliado Oro", "Gold Partner"], price: "US$25,000",
    line: ["Con presentaciones y conferencias en el escenario.", "Includes presentations and talks on stage."],
    items: [
      ["Todo lo del Paquete 4", "Everything in Package 4"],
      ["Presencia en la pantalla del escenario", "Presence on the stage screen"],
      ["6 velas de playa con tu marca", "6 beach flags with your brand"],
      ["Banderines con tu marca en el mercadillo hippie", "Bunting with your brand at the hippie market"],
      ["2 vallas interiores y 2 vallas exteriores hacia la calle", "2 indoor and 2 outdoor billboards facing the street"],
      ["2 presentaciones de 20 minutos en el escenario, en 2 días", "2 presentations of 20 minutes on stage, over 2 days"],
      ["2 conferencias en la carpa de conferencias", "2 talks in the conference tent"],
      ["Opción de jurado en la Elección de la Reina del Festival, de 1 a 6 días", "Option to sit on the Festival Queen pageant jury, 1 to 6 days"],
      ["4 pases de palco", "4 box passes"],
    ],
  },
  {
    n: 6, name: ["Aliado Platino", "Platinum Partner"], price: "US$30,000",
    line: ["Más vallas, más presentaciones y entrega de premios.", "More billboards, more presentations and prize-giving."],
    items: [
      ["Todo lo del Paquete 5", "Everything in Package 5"],
      ["4 vallas interiores y 4 vallas exteriores", "4 indoor and 4 outdoor billboards"],
      ["12 velas de playa con tu marca", "12 beach flags with your brand"],
      ["Banderines en el mercadillo hippie y en el pasillo de los stands premium", "Bunting at the hippie market and along the premium stands aisle"],
      ["4 presentaciones de 30 minutos en el escenario", "4 presentations of 30 minutes on stage"],
      ["5 conferencias en la carpa de conferencias", "5 talks in the conference tent"],
      ["Opción de jurado en la Elección de la Reina del Festival y en kitesurf", "Option to sit on the jury for the Festival Queen pageant and kitesurf"],
      ["Entrega de premios a los 5 primeros en las competiciones que elijas", "Prize-giving to the top 5 in the competitions you choose"],
      ["4 pases de palco", "4 box passes"],
    ],
  },
  {
    n: 7, name: ["Aliado Presentador", "Presenting Partner"], price: "US$38,000",
    line: ["Tu marca en la entrada y en todos los espacios.", "Your brand at the entrance and in every area."],
    items: [
      ["Todo lo del Paquete 6", "Everything in Package 6"],
      ["Tu marca en el letrero digital de la entrada", "Your brand on the entrance digital sign"],
      ["Rótulo en la entrada del Festival", "Sign at the Festival entrance"],
      ["Presencia de tu marca en todos los espacios: estudio de grabación, caseta de la Cruz Roja, área infantil y más", "Your brand in every space: recording studio, Red Cross booth, kids’ area and more"],
      ["4 pases de palco", "4 box passes"],
    ],
  },
];

/** What each package lists, by category. "–" means the website does not list it for that package. */
export const MATRIX: { label: Pair; cells: (string | Pair)[] }[] = [
  { label: ["Logo y página propia en la web", "Logo and own page on the website"], cells: ["✓", "✓", "✓", "✓", "✓", "✓", "✓"] },
  { label: ["Anuncios en pantalla (máx. 1 min)", "Screen ads (max. 1 min)"], cells: ["3", "6", "10", "≤ 20", "≤ 20", "≤ 20", "≤ 20"] },
  { label: ["Menciones diarias del presentador", "Daily host mentions"], cells: ["1", "2", "3", "5", "5", "5", "5"] },
  { label: ["Logo en el photocall de entrada", "Logo on the entrance photocall"], cells: ["✓", ["Destacado", "Featured"], ["Destacado", "Featured"], "✓", "✓", "✓", "✓"] },
  { label: ["Estudio de grabación", "Recording studio branding"], cells: ["–", "✓", "✓", "✓", "✓", "✓", "✓"] },
  { label: ["Set de prensa (en vivo)", "Press set (live broadcasts)"], cells: ["–", "–", "✓", "✓", "✓", "✓", "✓"] },
  { label: ["Entrevista y fotos profesionales", "Interview and professional photos"], cells: ["–", "✓", "✓", "–", "–", "–", "–"] },
  { label: ["Mención en nota de prensa", "Press release mention"], cells: ["–", "✓", "✓", "–", "–", "–", "–"] },
  { label: ["Vallas (interiores + exteriores)", "Billboards (indoor + outdoor)"], cells: ["–", "–", "–", "–", "2 + 2", "4 + 4", "4 + 4"] },
  { label: ["Velas de playa", "Beach flags"], cells: ["–", "–", "–", "–", "6", "12", "12"] },
  { label: ["Presentaciones en el escenario", "Stage presentations"], cells: ["–", "–", "–", "–", "2 × 20 min", "4 × 30 min", "4 × 30 min"] },
  { label: ["Conferencias en carpa", "Talks in the conference tent"], cells: ["–", "–", "–", "–", "2", "5", "5"] },
  { label: ["Jurado (opcional)", "Jury seat (optional)"], cells: ["–", "–", "–", "–", "✓", "✓", "✓"] },
  { label: ["Entrega de premios", "Prize-giving"], cells: ["–", "–", "–", "–", "–", "✓", "✓"] },
  { label: ["Pases", "Passes"], cells: ["2", "4", "4", "–", ["4 palco", "4 box"], ["4 palco", "4 box"], ["4 palco", "4 box"]] },
  { label: ["Letrero y rótulo de entrada", "Entrance signs"], cells: ["–", "–", "–", "–", "–", "–", "✓"] },
];

export const EXPERIENCE_SPONSORSHIPS: { name: Pair; text: Pair }[] = [
  { name: ["Carrera oficial", "Official race"], text: ["Dorsales, camisetas, arco de meta y premiación con tu marca.", "Race bibs, T-shirts, finish arch and prize-giving with your brand."] },
  { name: ["Voleibol", "Volleyball"], text: ["Cancha, uniformes y torneo de playa con tu nombre.", "Court, uniforms and beach tournament with your name."] },
  { name: ["Deportes acuáticos", "Water sports"], text: ["Kitesurf, kayak y paseos con tu marca en el agua y la orilla.", "Kitesurf, kayak and boat trips with your brand on the water and the shore."] },
  { name: ["Miss Festival", "Miss Festival"], text: ["Elección de la reina, banda, escenario y cobertura en prensa.", "Queen pageant, sash, stage and press coverage."] },
  { name: ["VIP Lounge", "VIP Lounge"], text: ["El espacio más exclusivo del festival, con tu marca en cada detalle.", "The festival’s most exclusive space, with your brand in every detail."] },
  { name: ["Área infantil", "Kids’ area"], text: ["Juegos, guardería y actividades para familias con tu marca.", "Games, childcare and family activities with your brand."] },
  { name: ["Food court", "Food court"], text: ["El punto de encuentro gastronómico de los cinco días.", "The food meeting point for all five days."] },
  { name: ["Exhibición de vehículos", "Vehicle exhibition"], text: ["Concentración, caravanas y exhibición de motor.", "Meet-ups, caravans and motor exhibition."] },
  { name: ["Escenario", "Stage"], text: ["Conciertos, DJ, bailes y menciones en tarima.", "Concerts, DJs, dancing and stage mentions."] },
  { name: ["Área inmobiliaria", "Real estate area"], text: ["Proyectos, conferencias y encuentros de negocio del sector.", "Projects, talks and business meetings for the industry."] },
];

export const STANDS = [
  { id: "2x2", name: "Stand 2 × 2 m", area: "4 m²", price: "US$5,000", text: ["El tamaño para empezar.", "The starter size."] as Pair },
  { id: "3x2", name: "Stand 3 × 2 m", area: "6 m²", price: "US$7,000", text: ["Más espacio para atender visitas.", "More room to welcome visitors."] as Pair },
  { id: "4x2", name: "Stand 4 × 2 m", area: "8 m²", price: "US$8,500", text: ["Más frente para tus proyectos.", "More frontage for your projects."] as Pair },
  { id: "6x2", name: "Stand 6 × 2 m", area: "12 m²", price: "US$12,000", text: ["El stand más grande del festival.", "The biggest stand at the festival."] as Pair },
];

export const OTHER_SPACES: { name: Pair; price: string; text: Pair }[] = [
  { name: ["Stand libre", "Open stand"], price: "US$1,000 / m", text: ["Por metro de fachada, 2 m de fondo. Techo, piso, luz y tomacorriente incluidos, supervisor y una azafata.", "Per metre of frontage, 2 m deep. Roof, flooring, lighting and power included, supervisor and one host."] },
  { name: ["Stand gastronómico", "Food stand"], price: "US$1,000", text: ["Espacio techado en el food court los cinco días. Precio propuesto, sujeto a confirmación de alcance, disponibilidad e impuestos.", "Covered space in the food court for all five days. Proposed price, subject to confirmation of scope, availability and taxes."] },
  { name: ["Mercadillo hippie", "Hippie market"], price: "RD$25,000", text: ["Espacio de 5 m² sin mobiliario, para emprendedores, artesanos y marcas independientes.", "5 m² space without furniture, for entrepreneurs, artisans and independent brands."] },
];

export const ACTIVITIES: { cat: Pair; items: Pair[] }[] = [
  { cat: ["Inmobiliaria e inversión", "Real estate and investment"], items: [["Proyectos y preventas", "Projects and pre-sales"], ["Open house privado", "Private open house"], ["Conferencias y paneles", "Talks and panels"], ["Stands comerciales", "Exhibitor stands"], ["Entrevistas", "Interviews"]] },
  { cat: ["Negocios", "Networking"], items: [["Encuentros de negocio", "Business meetings"], ["Reconocimientos (20 por día)", "Awards (20 a day)"], ["Profesionales de los países", "Professionals from each country"]] },
  { cat: ["Cultura y música", "Culture and music"], items: [["Conciertos y música en vivo", "Concerts and live music"], ["DJ y bailes", "DJs and dancing"], ["Elección de la reina y Miss Festival", "Queen’s election and Miss Festival"], ["Cultura de 10 países invitados, 2 por día", "Culture from 10 guest countries, 2 a day"]] },
  { cat: ["Gastronomía", "Food"], items: [["Food court", "Food court"], ["Mercadillo hippie", "Hippie market"]] },
  { cat: ["Playa y deporte", "Beach and sport"], items: [["Voleibol de playa", "Beach volleyball"], ["Carreras running y de bicicletas", "Running and bike races"], ["Exhibición de kitesurf", "Kitesurf show"], ["Excursiones y catamarán (con reserva)", "Excursions and catamaran (booking required)"]] },
  { cat: ["Familia y motor", "Family and motor"], items: [["Zona infantil supervisada", "Supervised kids’ zone"], ["Concentración y exhibición de vehículos", "Vehicle meet-up and exhibition"]] },
];

export const TERMS: Pair[] = [
  ["Las tarifas no incluyen el 18 % de ITBIS. No hay otros cargos obligatorios.", "Rates do not include 18% ITBIS (Dominican VAT). There are no other mandatory charges."],
  ["Se reserva con el 50 % y el resto se paga antes del 6 de enero de 2027. El pago total anticipado tiene 10 % de descuento.", "A 50% deposit books your space; the balance is due before January 6, 2027. Full advance payment gets 10% off."],
  ["Cancelando hasta el 21 de diciembre de 2026 se devuelve lo pagado menos el 25 % del total contratado. Después no hay reembolso, pero la reserva puede pasar a otra empresa o a la 3.ª edición.", "Cancel by December 21, 2026 and the amount paid is refunded minus 25% of the contracted total. After that there is no refund, but the booking can move to another company or to the 3rd edition."],
  ["Si el festival se reprograma por fuerza mayor, los beneficios se mantienen. Si no pudiera celebrarse, se devuelve la parte no entregada.", "If the festival is rescheduled due to force majeure, all benefits are kept. If it could not take place, the undelivered share is refunded."],
];

export const PRESS = [
  { outlet: "El Pregonero RD", date: ["17 sep 2026", "17 Sep 2026"] as Pair, title: "Las Terrenas se prepara para celebrar el Segundo Festival Internacional Inmobiliario", url: "https://elpregonerord.com/las-terrenas-se-prepara-para-celebrar-el-segundo-festival-internacional-inmobiliario/" },
  { outlet: "El Gran Santo Domingo", date: ["22 jun 2026", "22 Jun 2026"] as Pair, title: "Presentan oficialmente el 2do Festival Internacional Inmobiliario de Las Terrenas 2027", url: "https://www.elgransantodomingo.com/presentan-oficialmente-el-2do-festival-internacional-inmobiliario-de-las-terrenas-2027-cinco-dias-de-inversion-negocios-y-proyeccion-internacional/" },
  { outlet: "El Jaya", date: ["20 may 2026", "20 May 2026"] as Pair, title: "Fede Real Estate realiza el primer Festival Inmobiliario de Las Terrenas", url: "https://www.eljaya.com/257966/fede-real-estate-relaiza-el-primer-festival-inmobiliario-de-las-terrenas/" },
  { outlet: "Diario Social RD", date: ["11 may 2026", "11 May 2026"] as Pair, title: "Concluye con éxito el 1er Festival Inmobiliario de Las Terrenas y fortalece el atractivo de inversión en Samaná", url: "https://diariosocialrd.com/concluye-con-exito-el-1er-festival-inmobiliario-de-las-terrenas-y-fortalece-el-atractivo-de-inversion-en-samana/" },
  { outlet: "De Último Minuto", date: ["9 may 2026", "9 May 2026"] as Pair, title: "Inauguran el primer Festival Inmobiliario de Las Terrenas", url: "https://deultimominuto.com/nacionales/inauguran-el-primer-festival-inmobiliario-de-las-terrenas/" },
];

/** Three levels that group the seven published packages. Nothing is added or changed, only grouped. Names are a proposal. */
export const LEVELS: { id: string; name: Pair; range: string; from: string; packages: Pair; promise: Pair; points: Pair[] }[] = [
  {
    id: "presence",
    name: ["Presente", "Be there"],
    range: "US$1,000 – 6,000",
    from: "US$1,000",
    packages: ["Paquetes 1 a 3", "Packages 1 to 3"],
    promise: ["Tu marca está en el festival.", "Your brand is at the festival."],
    points: [
      ["Página propia en la web, redes y Google Maps", "Own page on the website, social media and Google Maps"],
      ["De 3 a 10 anuncios en pantalla", "3 to 10 screen ads"],
      ["Logo en el photocall de entrada", "Logo on the entrance photocall"],
    ],
  },
  {
    id: "visible",
    name: ["Visible", "Be seen"],
    range: "US$12,000 – 25,000",
    from: "US$12,000",
    packages: ["Paquetes 4 y 5", "Packages 4 and 5"],
    promise: ["Tu marca se ve y se escucha cada día.", "Your brand is seen and heard every day."],
    points: [
      ["Hasta 20 anuncios en pantalla", "Up to 20 screen ads"],
      ["5 menciones diarias del presentador y set de prensa", "5 host mentions a day and the press set"],
      ["Desde US$25,000: vallas, velas de playa y escenario", "From US$25,000: billboards, beach flags and stage time"],
    ],
  },
  {
    id: "lead",
    name: ["Protagonista", "Lead"],
    range: "US$30,000 – 38,000",
    from: "US$30,000",
    packages: ["Paquetes 6 y 7", "Packages 6 and 7"],
    promise: ["Tu marca protagoniza el festival.", "Your brand leads the festival."],
    points: [
      ["4 presentaciones de 30 minutos y 5 conferencias", "4 stage slots of 30 minutes and 5 talks"],
      ["8 vallas, 12 velas de playa y entrega de premios", "8 billboards, 12 beach flags and prize-giving"],
      ["Paquete 7: letrero y rótulo de entrada", "Package 7: the entrance signs"],
    ],
  },
];

/** Every photo of the 1st edition on the festival's website, with the organiser's own captions. */
export const EDITION: { id: string; caption: Pair }[] = (
  [
    ["img_4366", "Presentación de proyectos", "Project presentations"],
    ["ev-img_3966", "Escenario de noche", "Evening stage"],
    ["img_3780", "Premiados", "Award winners"],
    ["img_4071", "Entrevistas a patrocinadores", "Sponsor interviews"],
    ["img_4217", "Conferencias", "Talks"],
    ["img_3626", "Reconocimientos", "Awards"],
    ["img_4313", "Panel de expertos", "Expert panel"],
    ["img_4053", "Escenario", "Stage"],
    ["img_4392", "Palabras del presidente", "President’s speech"],
    ["img_4116", "Zona de stands", "Stand area"],
    ["img_4075", "Set de entrevistas", "Interview set"],
    ["img_4357", "Empresarios y autoridades", "Business leaders and authorities"],
    ["img_4163", "Reconocimientos", "Awards"],
    ["img_4297", "Panel de expertos", "Expert panel"],
    ["img_3485", "Merch oficial", "Official merch"],
    ["img_4387", "Invitados", "Guests"],
    ["p1048263", "Conferencias", "Talks"],
    ["img_4299", "Mesa de expertos", "Expert table"],
  ] as const
).map(([id, es, en]) => ({ id, caption: [es, en] as const }));

export const shot = (id: string) => photo(`ed1-${id}-1600`);

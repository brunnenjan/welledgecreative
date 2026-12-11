/**
 * Content of the new Ki'Kotemaal Kakaw website. Texts are Nana Mimi's own Spanish words from
 * "Website Mimy.pages" (lightly corrected), completed with durations, formats and the W'ayeb details
 * from the current kikotemaalcacao.com. Where the two differ (ceremony length: 2.5 h there, ~2 h on
 * the site) the current site is used. The short Nahual meanings are draft texts for Nana Mimi to review.
 */

export const WHATSAPP = "50255767184";
export const wa = (text: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

export const ASSETS = "/proposals/kiko-temaal/web";

/** Ceremonies and sessions: bookable any day, in a few hours. */
export type Session = {
  id: string;
  name: string;
  line: string;
  text: string;
  duration: string;
  img: string;
};

export const SESSIONS: Session[] = [
  {
    id: "conexion",
    name: "Conexión Kakaw",
    line: "Ceremonia de cacao",
    text: "Según la energía del día en el calendario maya. Tejes tu energía con tu nahual de nacimiento y meditamos para liberar lo que estás lista o listo para soltar.",
    duration: "~2 horas",
    img: "serving",
  },
  {
    id: "fuego",
    name: "Fuego Sagrado",
    line: "Ofrenda y agradecimiento",
    text: "Candelas, resinas, ocote, flores y semillas. Nana Mimi guía el altar paso a paso y hace la lectura del fuego para tu intención.",
    duration: "~2 horas",
    img: "fire-flowers",
  },
  {
    id: "temazcal",
    name: "Temazcal",
    line: "El útero de la tierra",
    text: "Una bóveda de barro, vapor de hierbas medicinales y la conexión con el útero sagrado de nuestro linaje materno.",
    duration: "~2,5 horas",
    img: "temazcal",
  },
  {
    id: "bano",
    name: "Baño de hierbas",
    line: "Purificación energética",
    text: "Para equilibrarte, atraer paz a tu cuerpo y liberarte de cargas emocionales o energéticas.",
    duration: "~1 hora",
    img: "herbal-tub",
  },
  {
    id: "masaje",
    name: "Masaje abdominal",
    line: "Tu sagrado femenino",
    text: "Limpieza energética de relaciones pasadas y de tu linaje, y revisión de la posición del útero.",
    duration: "1 hora",
    img: "massage",
  },
  {
    id: "taller",
    name: "Taller de cacao",
    line: "Del grano a tu barra",
    text: "Tuestas tu cacao, pelas las semillas y elaboras tu propia barra.",
    duration: "4 horas",
    img: "beans",
  },
  {
    id: "cocina",
    name: "Cocina tradicional",
    line: "Sabores tz'utujil",
    text: "Platos de San Juan con ingredientes del lugar y recetas con cacao ceremonial. Y comemos juntos.",
    duration: "~3 a 4 horas",
    img: "cooking",
  },
  {
    id: "plantas",
    name: "Plantas medicinales",
    line: "La sabiduría de la tierra",
    text: "Reconocer, cosechar y preparar plantas para sanar: pomadas, tinturas y aguas florales.",
    duration: "~4 horas o varios días",
    img: "teaching",
  },
];

/** Programs and retreats: several days, with a clear path and an end. */
export type Program = {
  id: string;
  name: string;
  kicker: string;
  lead: string;
  text: string;
  facts: [string, string][];
  learn: string[];
  img: string;
  cta: string;
};

export const PROGRAMS: Program[] = [
  {
    id: "training",
    name: "Training de cacao",
    kicker: "Formación · 9 días",
    lead: "Conviértete en facilitadora o facilitador de cacao, desde el linaje de Nana Mimi.",
    text: "Descubrirás el poder de la medicina que posees en tu interior. Al terminar tu iniciación empezarás a guiar círculos de cacao con personas que necesitan transmutar su dolor, sus traumas y sus miedos.",
    facts: [
      ["Duración", "9 días"],
      ["Formato", "Presencial en San Juan La Laguna"],
      ["Idiomas", "Español e inglés"],
      ["Al terminar", "Certificado"],
    ],
    learn: [
      "La historia de la semilla del cacao",
      "El cacao en la cultura maya",
      "El mes maya",
      "Ofrendas al fuego en los altares de las montañas",
      "Guiar tus propios círculos de cacao",
    ],
    img: "drum-smoke",
    cta: "Quiero información sobre el Training de cacao.",
  },
  {
    id: "calendario",
    name: "Calendario maya",
    kicker: "Curso · 20 días",
    lead: "Los 20 nahuales, tu cruz maya y cómo te guían en la vida.",
    text: "El calendario maya tiene 20 días, cada uno guiado por la energía de un nahual. Entenderás cada nahual y cuándo hacer ofrendas de fuego.",
    facts: [
      ["Duración", "20 días"],
      ["Formato", "En línea o presencial"],
      ["Idiomas", "Español e inglés"],
      ["Incluye", "La lectura de tu cruz maya"],
    ],
    learn: [
      "Los 20 nahuales",
      "Tu cruz maya",
      "Tus nahuales de fecundación y de destino",
      "Los nahuales que te equilibran",
      "Cuándo hacer ofrendas de fuego",
    ],
    img: "fire-circle",
    cta: "Quiero información sobre el curso de Calendario maya.",
  },
  {
    id: "masaje-curso",
    name: "Curso de masaje abdominal",
    kicker: "Formación · 3 o 10 días",
    lead: "Aprende a dar el masaje del sagrado femenino a otras personas.",
    text: "Balancea energéticamente el sagrado femenino, limpia relaciones pasadas y el linaje, y revisa la posición correcta del útero.",
    facts: [
      ["Curso básico", "3 días, 4 horas diarias"],
      ["Curso avanzado", "10 días, 5 horas diarias"],
      ["Formato", "Presencial en San Juan La Laguna"],
      ["Idiomas", "Español e inglés"],
    ],
    learn: [
      "El masaje para dar a otras personas",
      "Limpieza energética del linaje",
      "En el avanzado: hierbas medicinales para el útero",
      "Apoyo a los procesos femeninos",
    ],
    img: "massage",
    cta: "Quiero información sobre el curso de masaje abdominal.",
  },
  {
    id: "wayeb",
    name: "Peregrinación del W'ayeb",
    kicker: "Retiro · Año Nuevo Maya",
    lead: "El tiempo fuera del tiempo: cinco días de reflexión y fuego en los altares sagrados de las montañas.",
    text: "Guiados por Nana Mimi visitamos los altares de las montañas, ofrendamos a los guardianes y recibimos juntos el Año Nuevo Maya y su nuevo cargador.",
    facts: [
      ["Edición 2026", "8 noches junto al lago Atitlán"],
      ["Incluía", "Alojamiento, transporte y comidas"],
      ["Ceremonias", "Fuego, cacao y tabaco"],
      ["Próxima edición", "Fechas por anunciar"],
    ],
    learn: [
      "Ofrendas en los altares sagrados",
      "La energía de cada nahual del día",
      "La cultura y la cocina tz'utujil",
      "Interpretación español e inglés",
    ],
    img: "yurt-group",
    cta: "Quiero saber cuándo es la próxima Peregrinación del W'ayeb.",
  },
];

/** Every bookable thing, for the booking form. */
export const BOOKABLE = [
  ...SESSIONS.map((x) => ({ id: x.id, name: x.name })),
  ...PROGRAMS.map((x) => ({ id: x.id, name: x.name })),
];

/** How a Conexión Kakaw goes, in Nana Mimi's own description, split into four moments. */
export const STEPS = [
  {
    title: "Llegas al círculo",
    text: "Un espacio tranquilo y seguro en San Juan La Laguna. Solo necesitas un corazón abierto.",
    img: "lake-flowers",
  },
  {
    title: "Conoces el cacao",
    text: "Nana Mimi te explica el cacao, su medicina y la energía del día en el calendario maya.",
    img: "grinding",
  },
  {
    title: "Tejes tu energía",
    text: "En cada toma de cacao tejes tu energía con la de tu nahual de nacimiento.",
    img: "serving",
  },
  {
    title: "Sueltas y abres el corazón",
    text: "Meditamos para conectar con lo que estás lista o listo para liberar.",
    img: "mandala",
  },
];

export const GALLERY = [
  ["group-beach", "flowers-hands", "fire-group"],
  ["forest-ceremony", "garden-yoga", "yurt-group"],
];

/**
 * The twenty Nahuales in the order of Nana Mimi's stones, B'atz first, with her spellings.
 * Each stone photo is /nahual/<number>.webp.
 */
export const NAHUALES: { name: string; sign: string; text: string }[] = [
  {
    name: "B'atz",
    sign: "El hilo",
    text: "El tejido del tiempo, las artes y el principio de todo.",
  },
  {
    name: "E'",
    sign: "El camino",
    text: "El viaje, el destino, los pasos de la vida.",
  },
  {
    name: "Aj",
    sign: "La caña",
    text: "El hogar, la familia, la abundancia de la milpa.",
  },
  {
    name: "Ix",
    sign: "El jaguar",
    text: "La Madre Tierra, la mujer, los altares de las montañas y la magia.",
  },
  {
    name: "T'zikin",
    sign: "El pájaro",
    text: "La libertad, la visión desde lo alto, la abundancia.",
  },
  {
    name: "Ajmaq",
    sign: "El perdón",
    text: "Los ancestros, el perdón y aprender del error.",
  },
  {
    name: "Noj",
    sign: "La sabiduría",
    text: "La mente, las ideas y el buen consejo.",
  },
  {
    name: "Tijax",
    sign: "La obsidiana",
    text: "La sanación, cortar lo que hace daño.",
  },
  {
    name: "Kawoq",
    sign: "La tormenta",
    text: "La comunidad, la familia y las comadronas.",
  },
  {
    name: "Ajpu",
    sign: "El sol",
    text: "La luz, la victoria y el camino del espíritu.",
  },
  {
    name: "Imox",
    sign: "El agua",
    text: "Las aguas y las emociones, la intuición y lo que aún no se ve.",
  },
  {
    name: "I'q",
    sign: "El viento",
    text: "El aliento de la vida, la palabra y la comunicación.",
  },
  {
    name: "Aq'abal",
    sign: "El amanecer",
    text: "La luz que nace de la oscuridad, los nuevos comienzos.",
  },
  {
    name: "K'at",
    sign: "La red",
    text: "Lo que une y lo que enreda; la red que guarda las semillas.",
  },
  {
    name: "K'an",
    sign: "La serpiente",
    text: "La energía que se mueve, la sabiduría del cuerpo.",
  },
  {
    name: "K'eme",
    sign: "Los ancestros",
    text: "Morir y renacer. El búho de nuestro logo es K'eme: los abuelos que nos acompañan.",
  },
  {
    name: "Kej",
    sign: "El venado",
    text: "La fuerza, el equilibrio y los cuatro rumbos.",
  },
  {
    name: "Q'anil",
    sign: "La semilla",
    text: "La fertilidad, la abundancia, los colores del maíz.",
  },
  {
    name: "Toj",
    sign: "La ofrenda",
    text: "La gratitud, el pago a la vida, el fuego.",
  },
  {
    name: "T'zi",
    sign: "El perro",
    text: "La lealtad, la autoridad, la justicia.",
  },
];

/**
 * The living Maya count as day keepers in Guatemala keep it (GMT correlation 584283).
 * Checked: 21 Dec 2012 is 4 Ajpu, 12 Feb 2026 is 8 Imox (as on Nana Mimi's Wayeb page).
 * Returns the index into NAHUALES (B'atz first) and the day number 1 to 13.
 */
export function nahualOf(isoDate: string) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const days = Math.floor(Date.UTC(y, m - 1, d) / 86400000) + 2440588 - 584283;
  const number = ((((days + 3) % 13) + 13) % 13) + 1;
  const imoxFirst = (((days + 19) % 20) + 20) % 20;
  return { number, index: (imoxFirst + 10) % 20 };
}

export const BENEFITS = [
  "Empezar a liberar traumas emocionales y descansar tus cargas",
  "Reconectar con la alegría de tu niña o niño interior",
  "Abrir tu corazón",
];

export const FAQ = [
  {
    q: "¿Cuánto cuesta?",
    a: "Depende de la experiencia y de cuántas personas son. Escríbenos por WhatsApp y Nana Mimi te dice el precio y los días libres.",
  },
  {
    q: "¿Necesito experiencia?",
    a: "No. Solo un corazón abierto. Todas las experiencias son para quien llega por primera vez y para quien ya camina este camino.",
  },
  { q: "¿En qué idioma?", a: "En español y en inglés." },
  {
    q: "¿Dónde es?",
    a: "En San Juan La Laguna, a orillas del lago Atitlán: 7a calle.",
  },
  {
    q: "¿Puedo reservar el día que me quede bien?",
    a: "Sí. Las ceremonias y sesiones se pueden reservar en privado cualquier día: escríbenos y buscamos la fecha juntos.",
  },
  {
    q: "¿Qué hace diferente su cacao?",
    a: "Lo elaboramos nosotros a mano y lo damos en su estado natural, sin agregar otros ingredientes, para que el viaje de cada persona sea directamente con la medicina del cacao.",
  },
  {
    q: "¿Cómo reservo?",
    a: "Elige tu experiencia, la fecha y cuántas personas son. El mensaje llega listo al WhatsApp de Nana Mimi.",
  },
];

/** Where the faces are in each photo (object-position), so a crop never cuts a head. */
export const FOCUS: Record<string, string> = {
  serving: "50% 0%",
  "lake-flowers": "50% 25%",
  grinding: "50% 30%",
  mandala: "50% 0%",
  "fire-flowers": "50% 40%",
  temazcal: "50% 20%",
  massage: "50% 38%",
  beans: "50% 30%",
  teaching: "50% 55%",
  "drum-smoke": "50% 0%",
  "fire-circle": "50% 8%",
  "yurt-group": "50% 100%",
  "lake-pods": "50% 40%",
  "group-fire": "50% 14%",
  "lake-raise": "55% 40%",
};

/** Natural size of each photo, so the browser reserves the space before it loads and nothing jumps. */
export const DIMS: Record<string, [number, number]> = {
  beans: [480, 856],
  cooking: [640, 800],
  "drum-smoke": [640, 853],
  "fire-circle": [640, 853],
  "fire-flowers": [640, 853],
  "fire-group": [640, 480],
  "flowers-hands": [640, 853],
  "forest-ceremony": [640, 480],
  "garden-yoga": [640, 480],
  grinding: [480, 856],
  "group-beach": [640, 480],
  "group-fire": [640, 485],
  "herbal-tub": [640, 853],
  "lake-flowers": [640, 853],
  "lake-pods": [640, 1138],
  "lake-raise": [640, 457],
  mandala: [640, 853],
  massage: [640, 853],
  offering: [640, 1385],
  serving: [640, 853],
  teaching: [640, 1385],
  temazcal: [640, 853],
  "yurt-group": [640, 480],
};

/**
 * Real reviews of Ki'Kotemaal, copied word for word from the public Google Maps listing and the public
 * Tripadvisor page on 11 December 2026. Nothing is edited. Translated Tripadvisor reviews are marked.
 */
export type Review = {
  name: string;
  text: string;
  when?: string;
  title?: string;
  note?: string;
  lang?: "en";
};
export const SOURCES = {
  google: {
    label: "Google",
    rating: "5,0",
    count: 27,
    url: "https://www.google.com/maps?cid=11058392058237904952",
  },
  tripadvisor: {
    label: "Tripadvisor",
    rating: "5,0",
    count: 9,
    url: "https://www.tripadvisor.com/Attraction_Review-g1065829-d33376309-Reviews-Ki_Kotemaal_Kakaw-San_Juan_la_Laguna_Lake_Atitlan_Solola_Department_Western_Hig.html",
  },
} as const;
export const REVIEWS: Record<"google" | "tripadvisor", Review[]> = {
  google: [
    {
      name: "Adrian Aguado",
      text: "Ha sido una experiencia maravillosa y muy especial. La lectura de nuestros Nahuales y la ceremonia del fuego sagrado han sido momentos muy emotivos que recordaremos con muchísimo cariño.\n\nNana Mimi es una gran ajq'ij, que transmite confianza, sabiduría y cercanía. Desde el primer momento nos hemos sentido acogidos y hemos percibido una gran profesionalidad, tanto en sus explicaciones como en la manera de acompañarnos durante toda la experiencia.\n\nNos llevamos un recuerdo precioso y una experiencia que recomendamos de corazón a cualquier persona que visite San Juan La Laguna y quiera acercarse a la cultura y espiritualidad maya.\n\n¡Muchísimas gracias, Nana Mimi, por compartir este momento tan especial con nosotros!",
    },
    {
      name: "Anna",
      text: "Hicimos la ceremonia del cacao en pareja con Mimi y fue una experiencia muy enriquecedora. Cada uno as su modo, pero ambos conseguimos llegar a un nivel profundo de introspección que se centró en aspectos diferentes de nuestras vidas y se manifestó de también de formas distintas. Mimi realiza la ceremonia con mucho cariño y respeto hacia una tradición que se ha ido transmitiendo de mujer a mujer en su familia y te hace sentir cómoda y tranquila. Si buscas una experiencia auténtica y pausada, lejos de atracciones turísticas, esta ceremonia te gustará.",
    },
    {
      name: "Anna Maria Malinowska",
      text: "Creo que no puede haber una mejor experiencia que participar en una ceremonia de cacao en su lugar de su origen y donde se ha ido practicando durante siglos. Eso sí, olvídate de las imágenes de estar en círculo, agarrados de las manos y cantando canciones que puedes conocer de las redes sociales. Este es un proceso puro y real de reconexión, que te muestra tus luces y sombras, y Mimi te guía en ello. Nana Mimi tiene un conocimiento espiritual que estuvo siendo pasado de generación en generación y se nota la autenticidad y conexión que tiene con los espíritus y sus guias. Con su actitud humilde y corazón abierto acoge a cualquiera con calidez, siempre respetando los límites, tanto físicos como de apertura emocional. Para mí ha resultado ser una experiencia trascendental.\nRecibí también el masaje abdominal, o de útero, y me quedé asombrada con la precisión del diagnóstico energético.\nCualquier cosa que elijas, no saldrás defraudado. Mil gracias!",
    },
    {
      name: "Claudia Burgos",
      text: "Una experiencia increíble, muy recomendable! Gracias",
    },
  ],
  tripadvisor: [
    {
      name: "Amy H",
      when: "Feb 2026",
      title: "Cacao ceremony",
      lang: "en",
      text: "We went to mimi to experience a Cacao ceremony, not knowing what to expect. It was truly transformative and eye opening. We received a full explanation of the Mayan calendar, followed by our own Mayan birth date reading. The cacao ceremony was emotionally intense and very spiritual, mimi has true Mayan heritage and wisdom.\nWe are very grateful for the experience.\n\nThank you Mimi!",
    },
    {
      name: "Hari_Hertz",
      when: "Feb 2026",
      title: "Beautifully authentic Mayan cacao ceremony",
      lang: "en",
      text: "The cacao ceremony with Nana Mimi was very special and she creates a beautiful space to connect to the heart. Her wisdom and strong connection to ancestral traditions made this experience with her unforgettable, and I would recommend to anyone wanting the authentic experience of a Mayan cacao ceremony that works with and honours the relationship with cacao and to ancestral healing.",
    },
    {
      name: "Mahalie K",
      when: "Aug 2025",
      title: "Amazing cacao ceremony with a blessed Ajq'ij",
      lang: "en",
      text: "My family, friends, and I had an amazing experience with cacao and Nana Mimi and her student Gabi. This is not a touristy activity, but an authentic, spiritual experience. Some of us had participated in cacao ceremonies before, but they did not compare to Nana Mimi. She is the real deal and we thoroughly appreciated her sharing cacao and a little about the Mayan cosmovision with us. We hope to return and continue learning from Nana Mimi for years to come. Maltiox Nana Mimi!",
    },
    {
      name: "Hannah R",
      when: "Dec 2025",
      title: "Authentic. Powerful.",
      lang: "en",
      text: "I am so grateful to Mimi for sharing her ancestral knowledge and the traditions of her family with me. Each ceremony was carefully crafted and deeply healing. I feel lucky to have been able to crossed paths with Mimi 🩷",
    },
  ],
};

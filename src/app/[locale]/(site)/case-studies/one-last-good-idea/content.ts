/**
 * One Last Good Idea case study, English and German. Every fact is on onelastgoodidea.com or in its
 * project (checked 4 December 2026). No results or booking figures: the page shows what was built.
 */

export const SITE = "https://onelastgoodidea.com";
export const SITE_LINK = `${SITE}/?utm_source=welledgecreative&utm_medium=partner&utm_campaign=case_study`;

export const BRAND_COLORS = [
  { name: "Deep", hex: "#061719", light: true },
  { name: "Hull", hex: "#0B2427", light: true },
  { name: "Lagoon", hex: "#22AAA1", light: false },
  { name: "Sand", hex: "#EFE9DE", light: false },
  { name: "Foam", hex: "#F2EFE8", light: false },
];

type Shot = { img: string; label: string; caption: string; alt: string };

export type Copy = {
  crumbWork: string;
  eyebrow: string;
  title: string;
  lead: string;
  visit: string;
  heroAlt: string;
  facts: { label: string; value: string }[];
  startEyebrow: string;
  startTitle: string;
  start: string[];
  workEyebrow: string;
  workTitle: string;
  phases: { title: string; text: string }[];
  shotsEyebrow: string;
  shotsTitle: string;
  shots: Shot[];
  phoneCaption: string;
  phoneAlts: [string, string];
  brandEyebrow: string;
  brandTitle: string;
  brandText: string;
  brandType: string;
  nowEyebrow: string;
  nowTitle: string;
  now: { title: string; text: string }[];
  partnerEyebrow: string;
  partnerTitle: string;
  partnerIntro: string;
  partners: { name: string; text: string }[];
  closeTitle: string;
  closeText: string;
  closeCta: string;
  closeVisit: string;
};

export const COPY: Record<"en" | "de", Copy> = {
  en: {
    "crumbWork": "Work",
    "eyebrow": "Case study · One Last Good Idea",
    "title": "A film crew, one page and a clear way to get in touch.",
    "lead": "Luca and Clemens make films for estates, villas and yachts. I designed and built their website, so the films come first and an owner can write to them in one tap.",
    "visit": "Visit onelastgoodidea.com",
    "heroAlt": "The One Last Good Idea homepage: Guests don't book rooms. They book a feeling.",
    "facts": [
      {
        "label": "Client",
        "value": "One Last Good Idea, Stuttgart"
      },
      {
        "label": "Work",
        "value": "Web design, development, domain and hosting"
      },
      {
        "label": "Language",
        "value": "English"
      },
      {
        "label": "Status",
        "value": "Live since December 2026"
      }
    ],
    "startEyebrow": "Where we started",
    "startTitle": "Good footage needs a place to be seen.",
    "start": [
      "An owner of an estate, villa or yacht should see within seconds what this crew does, what one shoot delivers and who stands behind the camera.",
      "The page had to work as the first thing Luca and Clemens send to a possible client, on a phone as much as on a desktop."
    ],
    "workEyebrow": "What I did",
    "workTitle": "From idea to live page.",
    "phases": [
      {
        "title": "Story",
        "text": "The page is built like a journey: from one listing among many to the film that makes a place stand out."
      },
      {
        "title": "Design",
        "text": "An own design system called Tide, with colours taken from the sea in their footage."
      },
      {
        "title": "Build",
        "text": "Films, a music player and scroll scenes, built as a fast static website."
      },
      {
        "title": "Launch",
        "text": "Own domain, secure hosting in Germany, legal notice and privacy policy."
      }
    ],
    "shotsEyebrow": "Screens",
    "shotsTitle": "The page in use.",
    "shots": [
      {
        "img": "process",
        "label": "On location",
        "caption": "Outside, inside and on the water: what a shoot at a place looks like.",
        "alt": "Section showing a villa filmed on location next to what the shoot covers"
      },
      {
        "img": "work",
        "label": "Their films",
        "caption": "The proof plays right on the page.",
        "alt": "Two films from the Caribbean ready to play"
      },
      {
        "img": "contact",
        "label": "Contact",
        "caption": "One step to WhatsApp or email. No form in between.",
        "alt": "Closing section with buttons for WhatsApp and email"
      }
    ],
    "phoneCaption": "Made for the phone.",
    "phoneAlts": [
      "The homepage on a phone",
      "The crew section on a phone"
    ],
    "brandEyebrow": "Design",
    "brandTitle": "Colours from their own footage.",
    "brandText": "Deep water for the ground, foam and sand for type and light surfaces, and one accent: lagoon.",
    "brandType": "Type: Geist for headlines and text, Geist Mono for timecodes and labels.",
    "nowEyebrow": "The page today",
    "nowTitle": "What a visitor gets.",
    "now": [
      {
        "title": "Films first",
        "text": "The page opens on moving pictures from their own shoots."
      },
      {
        "title": "A clear offer",
        "text": "Main film, reel, vertical clips and original music, shown side by side."
      },
      {
        "title": "The people",
        "text": "Luca and Clemens introduce themselves with their backgrounds and languages."
      },
      {
        "title": "Privacy by default",
        "text": "No cookies, no analytics and no forms on their site."
      }
    ],
    "partnerEyebrow": "Partnership",
    "partnerTitle": "Film and website, made to fit each other.",
    "partnerIntro": "One Last Good Idea and Well Edge Creative work as partners for boutique hotels, yacht clubs, villas and everyone who wants to be seen and booked.",
    "partners": [
      {
        "name": "One Last Good Idea",
        "text": "Films the place: rooms, light, surroundings and sound, with music of their own."
      },
      {
        "name": "Well Edge Creative",
        "text": "Builds the website around it, so a guest who has seen the film finds a clear way to book."
      }
    ],
    "closeTitle": "Does your place need a film, a website, or both?",
    "closeText": "Tell me about your place. If a film is the right step, I will introduce you to Luca and Clemens.",
    "closeCta": "Book a discovery call",
    "closeVisit": "See their work"
  },
  de: {
    "crumbWork": "Projekte",
    "eyebrow": "Fallstudie · One Last Good Idea",
    "title": "Ein Filmteam, eine Seite und ein klarer Weg zum Kontakt.",
    "lead": "Luca und Clemens drehen Filme für Anwesen, Villen und Yachten. Ich habe ihre Website gestaltet und gebaut, damit die Filme zuerst wirken und Eigentümer sie mit einem Tipp erreichen.",
    "visit": "onelastgoodidea.com ansehen",
    "heroAlt": "Die Startseite von One Last Good Idea: Guests don't book rooms. They book a feeling.",
    "facts": [
      {
        "label": "Kunde",
        "value": "One Last Good Idea, Stuttgart"
      },
      {
        "label": "Leistung",
        "value": "Webdesign, Entwicklung, Domain und Hosting"
      },
      {
        "label": "Sprache",
        "value": "Englisch"
      },
      {
        "label": "Status",
        "value": "Live seit Dezember 2026"
      }
    ],
    "startEyebrow": "Ausgangslage",
    "startTitle": "Gutes Material braucht einen Ort, an dem man es sieht.",
    "start": [
      "Eigentümer von Anwesen, Villen und Yachten sollen in Sekunden sehen, was das Team macht, was ein Dreh liefert und wer hinter der Kamera steht.",
      "Die Seite soll das Erste sein, was Luca und Clemens möglichen Kunden schicken, auf dem Handy genauso wie am Rechner."
    ],
    "workEyebrow": "Was ich gemacht habe",
    "workTitle": "Von der Idee zur Live-Seite.",
    "phases": [
      {
        "title": "Geschichte",
        "text": "Die Seite ist wie eine Reise aufgebaut: vom einen Inserat unter vielen zum Film, mit dem ein Ort auffällt."
      },
      {
        "title": "Design",
        "text": "Ein eigenes Designsystem namens Tide, mit Farben aus dem Meer in ihren Aufnahmen."
      },
      {
        "title": "Umsetzung",
        "text": "Filme, ein Musikplayer und Scrollszenen, gebaut als schnelle statische Website."
      },
      {
        "title": "Start",
        "text": "Eigene Domain, sicheres Hosting in Deutschland, Impressum und Datenschutzerklärung."
      }
    ],
    "shotsEyebrow": "Ansichten",
    "shotsTitle": "Die Seite im Einsatz.",
    "shots": [
      {
        "img": "process",
        "label": "Vor Ort",
        "caption": "Außen, innen und auf dem Wasser: so sieht ein Dreh vor Ort aus.",
        "alt": "Abschnitt mit einer gefilmten Villa neben dem, was der Dreh abdeckt"
      },
      {
        "img": "work",
        "label": "Ihre Filme",
        "caption": "Die Arbeitsproben laufen direkt auf der Seite.",
        "alt": "Zwei Filme aus der Karibik zum Abspielen"
      },
      {
        "img": "contact",
        "label": "Kontakt",
        "caption": "Ein Schritt zu WhatsApp oder E-Mail. Kein Formular dazwischen.",
        "alt": "Abschlussbereich mit Knöpfen für WhatsApp und E-Mail"
      }
    ],
    "phoneCaption": "Fürs Handy gemacht.",
    "phoneAlts": [
      "Die Startseite auf dem Handy",
      "Der Team-Abschnitt auf dem Handy"
    ],
    "brandEyebrow": "Design",
    "brandTitle": "Farben aus ihren eigenen Aufnahmen.",
    "brandText": "Tiefes Wasser als Grund, Schaum und Sand für Schrift und helle Flächen, und ein Akzent: Lagune.",
    "brandType": "Schrift: Geist für Überschriften und Text, Geist Mono für Zeitcodes und Beschriftungen.",
    "nowEyebrow": "Die Seite heute",
    "nowTitle": "Was Besucher bekommen.",
    "now": [
      {
        "title": "Filme zuerst",
        "text": "Die Seite beginnt mit bewegten Bildern aus eigenen Drehs."
      },
      {
        "title": "Ein klares Angebot",
        "text": "Hauptfilm, Reel, Hochformat-Clips und eigene Musik, nebeneinander gezeigt."
      },
      {
        "title": "Die Menschen",
        "text": "Luca und Clemens stellen sich mit Werdegang und Sprachen vor."
      },
      {
        "title": "Datenschutz von Anfang an",
        "text": "Keine Cookies, keine Analyse und keine Formulare auf ihrer Seite."
      }
    ],
    "partnerEyebrow": "Partnerschaft",
    "partnerTitle": "Film und Website, die zusammenpassen.",
    "partnerIntro": "One Last Good Idea und Well Edge Creative arbeiten als Partner für Boutique Hotels, Yachtclubs, Villen und alle, die gesehen und gebucht werden wollen.",
    "partners": [
      {
        "name": "One Last Good Idea",
        "text": "Filmt den Ort: Räume, Licht, Umgebung und Ton, mit eigener Musik."
      },
      {
        "name": "Well Edge Creative",
        "text": "Baut die Website darum, damit Gäste nach dem Film einen klaren Weg zur Buchung finden."
      }
    ],
    "closeTitle": "Braucht dein Ort einen Film, eine Website oder beides?",
    "closeText": "Erzähl mir von deinem Ort. Wenn ein Film der richtige Schritt ist, stelle ich dich Luca und Clemens vor.",
    "closeCta": "Kennenlerngespräch buchen",
    "closeVisit": "Ihre Arbeit ansehen"
  },
};

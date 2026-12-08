import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import ProposalScroll from "../../ProposalScroll";
import { LANGS, href, pick, type Lang } from "../i18n";
import SiteShell from "../views/SiteShell";
import Home from "../views/Home";
import Sponsor from "../views/Sponsor";
import Exhibit from "../views/Exhibit";
import { About, Programme, Visit } from "../views/Pages";
import Documents from "../views/Documents";
import Proposal from "../views/Proposal";
import Identity from "../views/Identity";
import Kit from "../views/Kit";
import Queen from "../views/Queen";

const font = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--sans" });

const SITE_PAGES = {
  "": { title: ["Inicio", "Home"], view: Home },
  programme: { title: ["Programa", "Programme"], view: Programme },
  visit: { title: ["Visítanos", "Visit"], view: Visit },
  exhibit: { title: ["Expón", "Exhibit"], view: Exhibit },
  sponsor: { title: ["Patrocina", "Sponsor"], view: Sponsor },
  queen: { title: ["Reina del Festival", "Festival Queen"], view: Queen },
  about: { title: ["Nosotros y prensa", "About and press"], view: About },
} as const;

type SitePage = keyof typeof SITE_PAGES;
type Params = { slug?: string[] };

function read({ slug = [] }: Params) {
  const lang: Lang = LANGS.find((l) => l !== "en" && l === slug[0]) ?? "en";
  return { lang, rest: lang === "en" ? slug : slug.slice(1) };
}

export const dynamicParams = false;

export function generateStaticParams() {
  const proposal = [[], ["identity"], ["kit"], ["prospectus"], ["brochure"], ["summary"]];
  const website = Object.keys(SITE_PAGES).map((p) => (p ? ["site", p] : ["site"]));
  return LANGS.flatMap((lang) =>
    (lang === "en" || lang === "es" ? [...proposal, ...website] : website).map((path) => ({ slug: lang === "en" ? path : [lang, ...path] })),
  );
}

// A proposal for one client: reachable by link only, never listed or indexed.
export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { lang, rest } = read(await params);
  const t = pick(lang);
  const page = rest[0] === "site" ? SITE_PAGES[(rest[1] ?? "") as SitePage] : null;
  // Each website page travels on its own (WhatsApp, email, LinkedIn): its link preview has to explain itself.
  const preview: Partial<Record<string, [title: string, description: string]>> = {
    sponsor: [
      t("Patrocina el Festival Inmobiliario de Las Terrenas · 21–25 enero 2027 (borrador)", "Sponsor the Las Terrenas Real Estate Festival · January 21–25, 2027 (draft)"),
      t("Propiedades, negocios y Caribe en una playa de Samaná. Paquetes, precios y dossier.", "Property, business and the Caribbean on a beach in Samaná. Packages, prices and prospectus."),
    ],
    exhibit: [
      t("Expón en el Festival Inmobiliario de Las Terrenas · 21–25 enero 2027 (borrador)", "Exhibit at the Las Terrenas Real Estate Festival · January 21–25, 2027 (draft)"),
      t("Stands montados desde US$5,000 en Playa Punta Popy. Tamaños, precios y solicitud.", "Ready-built stands from US$5,000 at Playa Punta Popy. Sizes, prices and enquiry."),
    ],
    queen: [
      t("Casting de la Reina del Festival 2027 · Las Terrenas (borrador)", "Festival Queen casting 2027 · Las Terrenas (draft)"),
      t("De 17 a 25 años, nacidas en Samaná. Inscripción gratis hasta el 10 de enero.", "Aged 17 to 25, born in Samaná. Free applications until January 10."),
    ],
    visit: [
      t("Visita el Festival Inmobiliario de Las Terrenas · 21–25 enero 2027 (borrador)", "Visit the Las Terrenas Real Estate Festival · January 21–25, 2027 (draft)"),
      t("Entrada gratis. Propiedades, música, sabor y deporte en Playa Punta Popy.", "Free entry. Property, music, food and sport at Playa Punta Popy."),
    ],
  };
  const own = page ? preview[rest[1] ?? ""] : undefined;
  const title = own
    ? own[0]
    : page
    ? `${t(...(page.title as unknown as [string, string]))} | Festival Las Terrenas (${t("borrador", "draft")})`
    : t("Festival Las Terrenas × Well Edge Creative | Propuesta", "Festival Las Terrenas × Well Edge Creative | Proposal");
  const description = own
    ? own[1]
    : page
    ? t("Propiedades, negocios, música y playa. 21–25 de enero de 2027, Playa Punta Popy. Entrada gratis.", "Property, business, music and beach. January 21–25, 2027, Playa Punta Popy. Free entry.")
    : t("Más alianzas. Más oportunidades. Un festival más fuerte.", "More partnerships. More opportunity. A stronger festival.");
  const url = `${SITE_URL}${href(lang, rest.join("/"))}`;
  const image = `${SITE_URL}/proposals/festival-las-terrenas/og2.jpg`;
  return {
    title,
    description,
    robots: { index: false, follow: false, nocache: true },
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: "Well Edge Creative", title, description, images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { lang, rest } = read(await params);

  let content: React.ReactNode;
  if (rest.length === 0) content = <Proposal lang={lang} />;
  else if (rest[0] === "identity") content = <Identity lang={lang} />;
  else if (rest[0] === "kit") content = <Kit lang={lang} />;
  else if (rest[0] === "prospectus" || rest[0] === "brochure" || rest[0] === "summary") content = <Documents lang={lang} kind={rest[0]} />;
  else if (rest[0] === "site") {
    const key = (rest[1] ?? "") as SitePage;
    const page = SITE_PAGES[key];
    if (!page) notFound();
    const View = page.view;
    content = (
      <SiteShell lang={lang} page={key}>
        <View lang={lang} />
      </SiteShell>
    );
  } else notFound();

  return (
    <div className={`${font.className} ${font.variable}`} lang={lang}>
      <ProposalScroll />
      {/* The agency site's cookie banner, rotate notice and skip link are English only: off here, so
          both languages stay complete. Without the banner nothing is tracked for new visitors. */}
      <style>{`.cookie-banner,.landscape-overlay,.skip-link{display:none!important}`}</style>
      {content}
    </div>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import ProposalScroll from "../../ProposalScroll";
import { href, pick, type Lang } from "../i18n";
import SiteShell from "../views/SiteShell";
import Home from "../views/Home";
import Sponsor from "../views/Sponsor";
import Exhibit from "../views/Exhibit";
import { About, Programme, Visit } from "../views/Pages";
import Documents from "../views/Documents";
import Proposal from "../views/Proposal";
import Identity from "../views/Identity";

const font = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--sans" });
const serif = Newsreader({ subsets: ["latin"], display: "swap", variable: "--serif", axes: ["opsz"], style: ["normal", "italic"] });

const SITE_PAGES = {
  "": { title: ["Inicio", "Home"], view: Home },
  programme: { title: ["Programa", "Programme"], view: Programme },
  visit: { title: ["Visítanos", "Visit"], view: Visit },
  exhibit: { title: ["Expón", "Exhibit"], view: Exhibit },
  sponsor: { title: ["Patrocina", "Sponsor"], view: Sponsor },
  about: { title: ["Nosotros y prensa", "About and press"], view: About },
} as const;

type SitePage = keyof typeof SITE_PAGES;
type Params = { slug?: string[] };

function read({ slug = [] }: Params) {
  const lang: Lang = slug[0] === "es" ? "es" : "en";
  return { lang, rest: lang === "es" ? slug.slice(1) : slug };
}

export const dynamicParams = false;

export function generateStaticParams() {
  const paths = [
    [],
    ["identity"],
    ["prospectus"],
    ["brochure"],
    ["summary"],
    ...Object.keys(SITE_PAGES).map((p) => (p ? ["site", p] : ["site"])),
  ];
  return paths.flatMap((slug) => [{ slug }, { slug: ["es", ...slug] }]);
}

// A proposal for one client: reachable by link only, never listed or indexed.
export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { lang, rest } = read(await params);
  const t = pick(lang);
  const page = rest[0] === "site" ? SITE_PAGES[(rest[1] ?? "") as SitePage] : null;
  const title = page
    ? `${t(...(page.title as unknown as [string, string]))} | Festival Las Terrenas (${t("borrador", "draft")})`
    : t("Festival Las Terrenas × Well Edge Creative | Propuesta", "Festival Las Terrenas × Well Edge Creative | Proposal");
  const description = t("Más alianzas. Más oportunidades. Un festival más fuerte.", "More partnerships. More opportunity. A stronger festival.");
  const url = `${SITE_URL}${href(lang, rest.join("/"))}`;
  const image = `${SITE_URL}/proposals/festival-las-terrenas/og.jpg`;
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
    <div className={`${font.className} ${font.variable} ${serif.variable}`} lang={lang}>
      <ProposalScroll />
      {/* The agency site's cookie banner, rotate notice and skip link are English only: off here, so
          both languages stay complete. Without the banner nothing is tracked for new visitors. */}
      <style>{`.cookie-banner,.landscape-overlay,.skip-link{display:none!important}`}</style>
      {content}
    </div>
  );
}

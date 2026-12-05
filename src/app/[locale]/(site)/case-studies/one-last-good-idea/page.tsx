import type { Metadata } from "next";
import { Geist } from "next/font/google";
import CaseStudyContent from "./CaseStudyContent";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return locale === "de"
    ? {
        title: "One Last Good Idea: Landingpage für Imagefilme | Well Edge Creative",
        description: "Wie ein Filmteam für Hotels, Villen, Airbnbs und Boote eine eigene Seite mit eigener Domain bekam: Filme zuerst, Kontakt per WhatsApp oder E-Mail.",
      }
    : {
        title: "One Last Good Idea: a landing page for image films | Well Edge Creative",
        description: "How a film crew for hotels, villas, Airbnb stays and boats got its own page and domain: films first, contact by WhatsApp or email.",
      };
}

// Their own type: Geist for everything.
const sans = Geist({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-olgi" });

export default function OneLastGoodIdeaCaseStudyPage() {
  return (
    <div className="page-fade">
      <CaseStudyContent fonts={sans.variable} />
    </div>
  );
}

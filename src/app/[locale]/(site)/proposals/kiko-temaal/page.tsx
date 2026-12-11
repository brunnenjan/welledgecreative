import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import ProposalScroll from "../ProposalScroll";
import ProposalContent from "./ProposalContent";

const URL = `${SITE_URL}/en/proposals/kiko-temaal`;
const OG = `${SITE_URL}/proposals/kiko-temaal/og.jpg`;
const TITLE = "Ki'Kotemaal Kakaw × Well Edge Creative";
const DESCRIPTION = "Para Nana Mimi: terminar tu web para que cada persona que te busca encuentre su ceremonia.";

// A proposal for one client: reachable by link only, never listed or indexed.
export const metadata: Metadata = {
  title: `${TITLE} | Propuesta`,
  description: DESCRIPTION,
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    url: URL,
    siteName: "Well Edge Creative",
    title: TITLE,
    description: DESCRIPTION,
    locale: "es_ES",
    images: [{ url: OG, width: 1200, height: 630, alt: "Nana Mimi con cacao en las manos, frente al lago" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG] },
};

export default function KikoTemaalProposalPage() {
  return (
    <div className="page-fade">
      <ProposalScroll />
      <ProposalContent />
    </div>
  );
}

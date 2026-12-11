import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import ProposalScroll from "../../ProposalScroll";
import ProposalContentEn from "../ProposalContentEn";

const URL = `${SITE_URL}/en/proposals/kiko-temaal/en`;
const OG = `${SITE_URL}/proposals/kiko-temaal/og.jpg`;
const TITLE = "Ki'Kotemaal Kakaw × Well Edge Creative";
const DESCRIPTION =
  "For Nana Mimi: finishing your website so that everyone who looks for you finds their ceremony.";

// English copy of the proposal for one client: reachable by link only, never listed or indexed.
export const metadata: Metadata = {
  title: `${TITLE} | Proposal`,
  description: DESCRIPTION,
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    url: URL,
    siteName: "Well Edge Creative",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    images: [
      {
        url: OG,
        width: 1200,
        height: 630,
        alt: "Nana Mimi with cacao in her hands, in front of the lake",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG],
  },
};

export default function KikoTemaalProposalEnPage() {
  return (
    <div className="page-fade">
      <ProposalScroll />
      <ProposalContentEn />
    </div>
  );
}

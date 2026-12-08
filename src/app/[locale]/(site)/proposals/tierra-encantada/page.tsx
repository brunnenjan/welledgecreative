import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import ProposalScroll from "../ProposalScroll";
import ProposalContent from "./ProposalContent";

const URL = `${SITE_URL}/en/proposals/tierra-encantada`;
const OG = `${SITE_URL}/proposals/tierra-encantada/og.jpg`;
const DESCRIPTION = "Three ideas for Tierra Encantada, Nosara: more of the right guests, more retreats, less admin.";

// A proposal for one client: reachable by link only, never listed or indexed.
export const metadata: Metadata = {
  title: "Tierra Encantada × Well Edge Creative | Proposal",
  description: DESCRIPTION,
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    url: URL,
    siteName: "Well Edge Creative",
    title: "Tierra Encantada × Well Edge Creative",
    description: DESCRIPTION,
    images: [{ url: OG, width: 1200, height: 630, alt: "Tierra Encantada × Well Edge Creative" }],
  },
  twitter: { card: "summary_large_image", title: "Tierra Encantada × Well Edge Creative", description: DESCRIPTION, images: [OG] },
};

export default function TierraEncantadaProposalPage() {
  return (
    <div className="page-fade">
      <ProposalScroll />
      <ProposalContent />
    </div>
  );
}

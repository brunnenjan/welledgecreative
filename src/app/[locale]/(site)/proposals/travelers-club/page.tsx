import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import ProposalScroll from "../ProposalScroll";
import ProposalContent from "./ProposalContent";

const URL = `${SITE_URL}/en/proposals/travelers-club`;
const OG = `${SITE_URL}/proposals/travelers-club/og.jpg`;

// A proposal for one client: reachable by link only, never listed or indexed.
export const metadata: Metadata = {
  title: "Travelers Club × Well Edge Creative | A page for your waterfall tour",
  description: "A page of its own for the Monte Plata Waterfalls & Buggy Tour, with a mockup to click through.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: URL },
  // The card mail apps and messengers show when the link is shared.
  openGraph: {
    type: "website",
    url: URL,
    siteName: "Well Edge Creative",
    title: "Travelers Club × Well Edge Creative",
    description: "Your biggest day out deserves its own page.",
    images: [{ url: OG, width: 1200, height: 630, alt: "Travelers Club: ideas by Well Edge Creative" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Travelers Club × Well Edge Creative",
    description: "Your biggest day out deserves its own page.",
    images: [OG],
  },
};

export default function TravelersClubProposalPage() {
  return (
    <div className="page-fade">
      <ProposalScroll />
      <ProposalContent />
    </div>
  );
}

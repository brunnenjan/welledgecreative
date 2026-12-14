import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import ProposalScroll from "../ProposalScroll";
import ProposalContent from "./ProposalContent";

const URL = `${SITE_URL}/en/proposals/yara-wellness`;
const OG = `${SITE_URL}/proposals/yara-wellness/og.jpg`;
const DESCRIPTION = "Three ideas to make YARA Wellness easier to book, and a careful test with guests from Germany, Austria and Switzerland.";

// A proposal for one client: reachable by link only, never listed or indexed.
export const metadata: Metadata = {
  title: "YARA Wellness × Well Edge Creative | Proposal",
  description: DESCRIPTION,
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    url: URL,
    siteName: "Well Edge Creative",
    title: "YARA Wellness × Well Edge Creative",
    description: DESCRIPTION,
    images: [{ url: OG, width: 1200, height: 630, alt: "YARA Wellness × Well Edge Creative" }],
  },
  twitter: { card: "summary_large_image", title: "YARA Wellness × Well Edge Creative", description: DESCRIPTION, images: [OG] },
};

export default function YaraWellnessProposalPage() {
  return (
    <div className="page-fade">
      <ProposalScroll />
      <ProposalContent />
    </div>
  );
}

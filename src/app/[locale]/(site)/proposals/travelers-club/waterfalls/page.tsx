import type { Metadata } from "next";
import { Maven_Pro } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import ProposalScroll from "../../ProposalScroll";
import TourMockup from "./TourMockup";

// The tour page mockup shown inside the proposal, and on its own when opened full screen.
export const metadata: Metadata = {
  title: "Travelers Club | Waterfalls & Buggy Tour page mockup by Well Edge Creative",
  description: "A page of its own for the Monte Plata Waterfalls & Buggy Tour.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: `${SITE_URL}/en/proposals/travelers-club/waterfalls` },
};

// Their own type: Maven Pro.
const font = Maven_Pro({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export default function TravelersClubTourMockupPage() {
  return (
    <>
      <ProposalScroll />
      <TourMockup font={font.className} />
    </>
  );
}

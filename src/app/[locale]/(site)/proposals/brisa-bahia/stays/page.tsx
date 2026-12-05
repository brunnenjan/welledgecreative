import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import ProposalScroll from "../../ProposalScroll";
import StaysContent from "./StaysContent";

// A proposal for one client: reachable by link only, never listed or indexed.
export const metadata: Metadata = {
  title: "Brisa Bahía × Well Edge Creative | A website for stays",
  description: "A homepage draft for stays at Brisa Bahía, with booking options and timing.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: `${SITE_URL}/en/proposals/brisa-bahia/stays` },
};

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-stay" });

export default function BrisaStaysPage() {
  return (
    <div className={`page-fade ${serif.variable}`}>
      <ProposalScroll />
      <StaysContent />
    </div>
  );
}

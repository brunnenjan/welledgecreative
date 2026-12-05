import type { Metadata } from "next";
import { Hanken_Grotesk, Marcellus, Pinyon_Script } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import ProposalScroll from "../../ProposalScroll";
import StaysContent from "./StaysContent";

// A proposal for one client: reachable by link only, never listed or indexed.
export const metadata: Metadata = {
  title: "Brisa Bahía | Stay between jungle and sea (draft by Well Edge Creative)",
  description: "A booking page draft for secluded stays at Brisa Bahía, Colombia.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: `${SITE_URL}/en/proposals/brisa-bahia/stays` },
};

// Brisa Bahía's own type, as in the homepage mockup.
const title = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-title" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-script" });
const body = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body" });

export default function BrisaStaysPage() {
  return (
    <>
      <ProposalScroll />
      <StaysContent fonts={`${title.variable} ${script.variable} ${body.variable}`} />
    </>
  );
}

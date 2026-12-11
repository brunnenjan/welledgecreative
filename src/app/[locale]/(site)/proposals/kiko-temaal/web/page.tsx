import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import ProposalScroll from "../../ProposalScroll";
import WebContent from "./WebContent";

// A draft for one client: reachable by link only, never listed or indexed.
export const metadata: Metadata = {
  title: "Ki'Kotemaal Kakaw | Cacao ceremonial en San Juan La Laguna (borrador de Well Edge Creative)",
  description: "Borrador de la nueva web de Nana Mimi: ceremonias de cacao, los 20 Nahuales y reservas por WhatsApp.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: `${SITE_URL}/en/proposals/kiko-temaal/web` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/en/proposals/kiko-temaal/web`,
    title: "Ki'Kotemaal Kakaw · borrador de la nueva web",
    description: "Ceremonias de cacao, los 20 Nahuales y reservas por WhatsApp con Nana Mimi.",
    locale: "es_ES",
    images: [{ url: `${SITE_URL}/proposals/kiko-temaal/web/og.jpg`, width: 1200, height: 630 }],
  },
};

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--kk-serif" });
const sans = DM_Sans({ subsets: ["latin"], variable: "--kk-sans" });

export default function KikoWebDraftPage() {
  return (
    <>
      <ProposalScroll />
      <WebContent fonts={`${serif.variable} ${sans.variable}`} />
    </>
  );
}

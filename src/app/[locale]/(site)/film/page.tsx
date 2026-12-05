import type { Metadata } from "next";
import FilmContent from "./FilmContent";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return locale === "de"
    ? {
        title: "Drohnenfilm und Website für Boutique Hotels und Yachten | Well Edge Creative",
        description: "Film mit Drohne von One Last Good Idea, Website von Well Edge Creative: ein Weg vom ersten Eindruck bis zur Anfrage, für Boutique Hotels, Yachten und Yachtclubs.",
      }
    : {
        title: "Drone film and website for boutique hotels and yachts | Well Edge Creative",
        description: "Drone film by One Last Good Idea, website by Well Edge Creative: one path from first impression to enquiry, for boutique hotels, yachts and yacht clubs.",
      };
}

export default function FilmPage() {
  return (
    <div className="page-fade">
      <FilmContent />
    </div>
  );
}

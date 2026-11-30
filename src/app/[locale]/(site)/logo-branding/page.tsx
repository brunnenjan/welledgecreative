import type { Metadata } from "next";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, type Locale } from "@/i18n/config";
import LogoBrandingContent from "./LogoBrandingContent";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = (isLocale(locale) ? locale : "en") as Locale;
  const dictionary = await getDictionary(resolvedLocale);
  const meta = dictionary.logoBrandingPage?.meta as { title?: string; description?: string } | undefined;

  return {
    title: meta?.title ?? "Logo Design & Branding | Well Edge Creative",
    description:
      meta?.description ??
      "Logo design, logo refreshes and brand basics for founders and small businesses. See the logos, how I work and what you receive at the end.",
  };
}

export default function LogoBrandingPage() {
  return (
    <div className="page-fade">
      <LogoBrandingContent />
    </div>
  );
}

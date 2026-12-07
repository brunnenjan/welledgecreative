export type Lang = "es" | "en";

/** Both languages side by side at the place of use, so neither can be forgotten. */
export type Pair = readonly [es: string, en: string];
export type T = (es: string, en: string) => string;
export const pick = (lang: Lang): T => (es, en) => (lang === "es" ? es : en);
export const from = (lang: Lang) => (p: Pair) => p[lang === "es" ? 0 : 1];

export const BASE = "/en/proposals/festival-las-terrenas";
export const href = (lang: Lang, path = "") => `${BASE}${lang === "es" ? "/es" : ""}${path ? `/${path}` : ""}`;
export const site = (lang: Lang, page = "", hash = "") =>
  `${href(lang, page ? `site/${page}` : "site")}${hash ? `#${hash}` : ""}`;

export const ASSETS = "/proposals/festival-las-terrenas";
const THEIRS = "https://festivaldelasterrenas.com/assets/v2";
/**
 * A photo from the festival's own website. The two "beach-" ones are our own copies of Unsplash photos
 * of Las Terrenas (Unsplash License): beach-bay by Victor Rosario, beach-sail by Ruddy Corporan.
 */
export const photo = (name: string) => (name.startsWith("beach-") ? `${ASSETS}/${name}.webp` : `${THEIRS}/w/${name}.webp`);
export const sponsorLogo = (name: string) => `${THEIRS}/sponsors/${name}.webp`;

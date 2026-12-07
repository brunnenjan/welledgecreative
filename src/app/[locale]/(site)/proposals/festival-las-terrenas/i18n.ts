import fr from "./locales/fr.json";
import de from "./locales/de.json";
import it from "./locales/it.json";
import pt from "./locales/pt.json";

export const LANGS = ["en", "es", "fr", "de", "it", "pt"] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_NAMES: Record<Lang, string> = { en: "English", es: "Español", fr: "Français", de: "Deutsch", it: "Italiano", pt: "Português" };
/** The proposal and the PDFs exist in Spanish and English; the festival website in all six. */
export const docLang = (lang: Lang) => (lang === "es" ? "es" : "en");

// The other languages are looked up by the English sentence; a missing one falls back to English.
const MORE: Record<string, Record<string, string>> = { fr, de, it, pt };
const say = (lang: Lang, es: string, en: string) => (lang === "es" ? es : (MORE[lang]?.[en] ?? en));

/** Both languages side by side at the place of use, so neither can be forgotten. */
export type Pair = readonly [es: string, en: string];
export type T = (es: string, en: string) => string;
export const pick = (lang: Lang): T => (es, en) => say(lang, es, en);
export const from = (lang: Lang) => (p: Pair) => say(lang, p[0], p[1]);

export const BASE = "/en/proposals/festival-las-terrenas";
export const href = (lang: Lang, path = "") => `${BASE}${lang === "en" ? "" : `/${lang}`}${path ? `/${path}` : ""}`;
export const site = (lang: Lang, page = "", hash = "") =>
  `${href(lang, page ? `site/${page}` : "site")}${hash ? `#${hash}` : ""}`;

export const ASSETS = "/proposals/festival-las-terrenas";
const THEIRS = "https://festivaldelasterrenas.com/assets/v2";
/**
 * A photo from the festival's own website. The two "beach-" ones are our own copies of Unsplash photos
 * of Las Terrenas (Unsplash License): beach-bay-s by Victor Rosario, beach-sail-s by Ruddy Corporan.
 */
/** "ev-" (event) and "dest-" (stills from the promo video) come from the photo pack supplied to Well Edge. */
export const photo = (name: string) =>
  /^(ev|dest)-/.test(name) ? `${ASSETS}/pack/${name}.webp` : name.startsWith("beach-") ? `${ASSETS}/${name}.webp` : `${THEIRS}/w/${name}.webp`;
export const sponsorLogo = (name: string) => `${THEIRS}/sponsors/${name}.webp`;

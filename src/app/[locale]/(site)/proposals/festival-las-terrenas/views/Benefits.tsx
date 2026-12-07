/* eslint-disable @next/next/no-img-element */
import { shot } from "../data";
import { photo, pick, site, type Lang } from "../i18n";
import { Head } from "./ui";
import s from "./site.module.css";

/** The answer a sponsor looks for first: what do I get, and from which price. Published benefits only. */
export default function Benefits({ lang, proof }: { lang: Lang; proof?: boolean }) {
  const t = pick(lang);
  const items: [string, string, string][] = [
    [t("Tu página y tu logo en la web", "Your own page and logo online"), t("Presentación de tu empresa, foto de la dirección y logo entre los patrocinadores.", "Your company profile, your CEO’s photo and your logo among the sponsors."), t("desde US$1,000", "from US$1,000")],
    [t("Redes sociales y Google Maps", "Social media and Google Maps"), t("Instagram, Facebook, TikTok y YouTube del festival, y 6 fotos de tu negocio en Maps.", "The festival’s Instagram, Facebook, TikTok and YouTube, plus 6 photos of your business on Maps."), t("desde US$1,000", "from US$1,000")],
    [t("Pantalla y presentador", "On screen and on the microphone"), t("De 3 a 20 anuncios en pantalla y de 1 a 5 menciones al día.", "3 to 20 screen ads and 1 to 5 host mentions a day."), t("desde US$1,000", "from US$1,000")],
    [t("Entrevista, fotos y prensa", "Interview, photos and press"), t("Entrevista en video, fotos profesionales y mención en la nota de prensa.", "A video interview, professional photos and a mention in the press release."), t("US$3,000 y US$6,000", "US$3,000 and US$6,000")],
    [t("Presencia en la playa y el escenario", "Presence on the beach and on stage"), t("Vallas, velas de playa, presentaciones y conferencias.", "Billboards, beach flags, stage presentations and talks."), t("desde US$25,000", "from US$25,000")],
    [t("Pases para tu equipo y clientes", "Passes for your team and clients"), t("Pases al festival o de palco, según el paquete.", "Festival or box passes, depending on the package."), t("según el paquete", "by package")],
  ];

  return (
    <section className={s.section} id="benefits">
      <Head kicker={t("Patrocinio", "Sponsorship")} title={t("Qué recibes como patrocinador", "What you get as a sponsor")} text={t("Tu marca ante compradores, inversionistas y visitantes, en internet y en la playa.", "Your brand in front of buyers, investors and visitors, online and on the beach.")} />
      <ol className={s.benefits}>
        {items.map(([title, text, price]) => (
          <li key={title}>
            <strong>{title}</strong>
            <p>{text}</p>
            <em>{price}</em>
          </li>
        ))}
      </ol>
      {proof && (
        <div className={s.proof}>
          {([
            [shot("img_4313"), t("Panel con pared de marcas", "Panel with a brand backdrop")],
            [photo("ev-img_3966"), t("Escenario con marcas, de noche", "Branded stage at night")],
            [shot("img_4075"), t("Entrevistas grabadas", "Recorded interviews")],
          ] as const).map(([src, caption]) => (
            <figure key={src}>
              <img src={src} alt={caption} loading="lazy" />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
      {proof && <p className={s.small}>{t("Fotos de la 1.ª edición. Toca una foto para verla grande.", "Photos from the 1st edition. Tap a photo to see it large.")}</p>}
      <p className={s.reach}>
        <span><b>3,000</b> {t("visitantes al día (proyección)", "visitors a day (projected)")}</span>
        <span><b>61</b> {t("países en la convocatoria internacional", "countries in the international outreach")}</span>
        <span><b>5</b> {t("días frente al mar", "days by the sea")}</span>
      </p>
      <div className={s.actions}>
        <a className={`${s.btn} ${s.primary}`} href={site(lang, "sponsor", "enquiry")} data-event="sponsor_cta">{t("Pedir una propuesta", "Request a Sponsorship Proposal")}</a>
        <a className={`${s.btn} ${s.ghost}`} href={site(lang, "sponsor", "packages")}>{t("Ver los 7 paquetes", "See all 7 packages")}</a>
      </div>
      <p className={s.small}>{t("Precios sin ITBIS (18 %). El festival no garantiza ventas, contactos, alcance ni retorno de inversión.", "Prices exclude ITBIS (18%). The festival does not guarantee sales, leads, reach or a return on investment.")}</p>
    </section>
  );
}

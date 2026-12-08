/* eslint-disable @next/next/no-img-element */
import { shot } from "../data";
import { photo, pick, site, type Lang } from "../i18n";
import { Head } from "./ui";
import s from "./site.module.css";

/** The answer a sponsor looks for first: what is in it for me, what is included, from which price. Published benefits only. */
export default function Benefits({ lang, proof }: { lang: Lang; proof?: boolean }) {
  const t = pick(lang);
  // what the sponsor gains · why it matters · what is included · from which price
  const items: [string, string, string, string][] = [
    [t("Los compradores te encuentran", "Buyers can find you"), t("Quien busca el festival encuentra tu empresa.", "Anyone looking up the festival finds your company."), t("Presentación de tu empresa, foto de la dirección y logo entre los patrocinadores.", "Your company profile, your CEO’s photo and your logo among the sponsors."), t("desde US$1,000", "from US$1,000")],
    [t("Llegas más allá de la playa", "You reach beyond the beach"), t("Tu marca viaja por los canales del festival y por Google Maps.", "Your brand travels through the festival’s channels and Google Maps."), t("Instagram, Facebook, TikTok y YouTube del festival, y 6 fotos de tu negocio en Maps.", "The festival’s Instagram, Facebook, TikTok and YouTube, plus 6 photos of your business on Maps."), t("desde US$1,000", "from US$1,000")],
    [t("Tu nombre se queda", "Your name sticks"), t("Te ven y te escuchan una y otra vez durante cinco días.", "Seen and heard again and again over five days."), t("De 3 a 20 anuncios en pantalla y de 1 a 5 menciones al día.", "3 to 20 screen ads and 1 to 5 host mentions a day."), t("desde US$1,000", "from US$1,000")],
    [t("Te llevas contenido", "You take content home"), t("Material para mostrar a tus clientes que estuviste.", "Material to show your clients you were there."), t("Entrevista en video, fotos profesionales y mención en la nota de prensa.", "A video interview, professional photos and a mention in the press release."), t("US$3,000 y US$6,000", "US$3,000 and US$6,000")],
    [t("Presentas en persona", "You present in person"), t("Muestras tu oferta a quienes recorren el festival.", "Show your offer to the people walking the festival."), t("Vallas, velas de playa, presentaciones y conferencias.", "Billboards, beach flags, stage presentations and talks."), t("desde US$25,000", "from US$25,000")],
    [t("Invitas a tus clientes", "You host your clients"), t("Un día frente al mar para hablar de negocios sin escritorio.", "A day by the sea to talk business without a desk."), t("Pases al festival o de palco, según el paquete.", "Festival or box passes, depending on the package."), t("según el paquete", "by package")],
  ];

  return (
    <section className={s.section} id="benefits">
      <Head kicker={t("Patrocinio", "Sponsorship")} title={t("Qué gana tu empresa", "How your company benefits")} />
      <ol className={s.benefits}>
        {items.map(([title, gain, text, price]) => (
          <li key={title}>
            <strong>{title}</strong>
            <p>{gain}</p>
            <p className={s.included}>{text}</p>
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
      <div className={s.actions}>
        <a className={`${s.btn} ${s.primary}`} href={site(lang, "sponsor", "enquiry")} data-event="sponsor_cta">{t("Pedir una propuesta", "Request a Sponsorship Proposal")}</a>
      </div>
      <p className={s.small}>{t("Precios sin ITBIS (18 %). El festival no garantiza ventas, contactos, alcance ni retorno de inversión.", "Prices exclude ITBIS (18%). The festival does not guarantee sales, leads, reach or a return on investment.")}</p>
    </section>
  );
}

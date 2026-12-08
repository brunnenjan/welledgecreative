/* eslint-disable @next/next/no-img-element */
import { SITE_URL } from "@/lib/site";
import { ASSETS, href, pick, site, type Lang } from "../i18n";
import CopyBlock from "./CopyBlock";
import s from "./kit.module.css";

/** The sales kit for the organising team: approve, copy, send. Every piece ends at the sponsor page. */
export default function Kit({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const other: Lang = lang === "es" ? "en" : "es";
  const link = `${SITE_URL}${site(lang, "sponsor")}`;

  const messages: [string, string, string][] = [
    [
      t("Invitación del presidente · WhatsApp", "Founder invitation · WhatsApp"),
      t("Para contactos que ya conocen a Fede. Menos de un minuto.", "For contacts who already know Fede. Under a minute."),
      t(`Hola [nombre], del 21 al 25 de enero celebramos el 2.º Festival Internacional Inmobiliario en Las Terrenas y me gustaría que [empresa] estuviera. Aquí está todo, con paquetes y precios:\n${link}\n¿Le echa un vistazo y me dice? Un abrazo, Fede`, `Hi [name], from January 21 to 25 we hold the 2nd International Real Estate Festival in Las Terrenas and I would like [company] to be part of it. Everything is here, with packages and prices:\n${link}\nWould you take a look and let me know? Warm regards, Fede`),
    ],
    [
      t("Invitación del presidente · correo", "Founder invitation · email"),
      t("Para dirección o marketing de una empresa.", "For a company’s management or marketing."),
      t(`Asunto: [Empresa] en el Festival Inmobiliario de Las Terrenas, 21–25 de enero\n\nEstimado/a [nombre]:\n\nDel 21 al 25 de enero de 2027 reunimos en la playa de Las Terrenas a desarrolladores, agencias, inversionistas, empresas de servicios y público. La primera edición se celebró en mayo de 2026.\n\nEn esta página puede ver el festival, los paquetes, los precios y descargar el dossier para su equipo:\n${link}\n\nSi le interesa, con gusto lo conversamos.\n\nUn cordial saludo\nFede Busquets`, `Subject: [Company] at the Las Terrenas Real Estate Festival, January 21–25\n\nDear [name],\n\nFrom January 21 to 25, 2027 we bring developers, agencies, investors, service companies and the public together on the beach in Las Terrenas. The first edition took place in May 2026.\n\nThis page shows the festival, the packages and the prices, with a prospectus you can pass to your team:\n${link}\n\nIf it is of interest, I would be glad to talk.\n\nKind regards\nFede Busquets`),
    ],
    [
      t("Recordatorio breve", "Short follow-up"),
      t("Unos días después, si no hubo respuesta.", "A few days later, if there was no reply."),
      t(`Hola [nombre], le dejo de nuevo el enlace del festival: ${link}\nLas condiciones y la disponibilidad se confirman por orden de llegada. ¿Le llamo diez minutos?`, `Hi [name], here is the festival link again: ${link}\nTerms and availability are confirmed in order of arrival. Shall I call you for ten minutes?`),
    ],
    [
      t("Para socios y asociaciones", "For partners and associations"),
      t("Para que lo compartan con sus miembros o clientes.", "For them to share with members or clients."),
      t(`Compartimos una oportunidad para empresas de nuestra red: el 2.º Festival Internacional Inmobiliario de Las Terrenas, 21 al 25 de enero de 2027, Samaná, República Dominicana. Patrocinios y stands:\n${link}`, `Sharing an opportunity for businesses in our network: the 2nd Las Terrenas International Real Estate Festival, January 21–25, 2027, Samaná, Dominican Republic. Sponsorship and stands:\n${link}`),
    ],
    [
      "LinkedIn",
      t("Publicación para la página del festival o el perfil de Fede.", "A post for the festival page or Fede’s profile."),
      t(`21–25 de enero de 2027, Playa Punta Popy.\nEl 2.º Festival Internacional Inmobiliario de Las Terrenas reúne propiedades, negocios y vida caribeña en un mismo lugar.\nAbrimos patrocinios para empresas que quieran estar:\n${link}\n#LasTerrenas #Samaná #BienesRaíces`, `January 21–25, 2027, Playa Punta Popy.\nThe 2nd Las Terrenas International Real Estate Festival brings property, business and Caribbean life to one place.\nSponsorship is open to companies that want to be there:\n${link}\n#LasTerrenas #Samana #RealEstate`),
    ],
  ];

  return (
    <main className={s.page}>
      <header className={s.top}>
        <a href={href(lang)}>← {t("Volver a la propuesta", "Back to the proposal")}</a>
        <a href={href(other, "kit")}>{other === "es" ? "Español" : "English"}</a>
      </header>
      <img className={s.brand} src="/proposals/festival-las-terrenas/welledge.webp" alt="Well Edge Creative" width={900} height={326} />
      <h1>{t("Kit de ventas", "Sales kit")}</h1>
      <p className={s.lead}>{t("Apruebe, copie y envíe. Todo lleva a la misma página de patrocinio. Son borradores: nada se envía desde aquí y los textos en nombre de Fede requieren su aprobación.", "Approve, copy and send. Everything leads to the same sponsor page. These are drafts: nothing is sent from here, and texts in Fede’s name need his approval.")}</p>

      <h2>{t("Mensajes", "Messages")}</h2>
      {messages.map(([title, hint, text]) => <CopyBlock key={title} lang={lang} title={title} hint={hint} text={text} />)}

      <h2>{t("Gráficas para compartir", "Shareable graphics")}</h2>
      <div className={s.graphics}>
        {([
          [`share3-square-${lang}.jpg`, t("Cuadrada · WhatsApp e Instagram", "Square · WhatsApp and Instagram")],
          [`share3-wide-${lang}.jpg`, t("Horizontal · LinkedIn y correo", "Wide · LinkedIn and email")],
        ] as const).map(([file, name]) => (
          <figure key={file}>
            <img src={`${ASSETS}/${file}`} alt={name} />
            <figcaption><a href={`${ASSETS}/${file}`} download>{name} ↓</a></figcaption>
          </figure>
        ))}
      </div>

      <h2>{t("Documentos y páginas", "Documents and pages")}</h2>
      <ul className={s.files}>
        {([
          [site(lang, "sponsor"), t("Página internacional de patrocinio", "International sponsorship page")],
          [`${ASSETS}/prospectus-es.pdf`, "Dossier de patrocinio (español)"],
          [`${ASSETS}/prospectus-en.pdf`, "Sponsorship prospectus (English)"],
          [`${ASSETS}/summary-${lang}.pdf`, t("Resumen ejecutivo", "Executive overview")],
          [`${ASSETS}/brochure-${lang}.pdf`, t("Folleto de expositores", "Exhibitor brochure")],
          [site(lang, "sponsor", "sector"), t("Visualizaciones por sector", "Visuals by sector")],
        ] as const).map(([to, name]) => <li key={to}><a href={to} target="_blank" rel="noopener">{name} →</a></li>)}
      </ul>
    </main>
  );
}

/* eslint-disable @next/next/no-img-element */
import { CONTACT, OTHER_SPACES, STANDS, shot, wa } from "../data";
import { ASSETS, docLang, from, photo, pick, type Lang } from "../i18n";
import Gallery from "./Gallery";
import Lead, { Choose } from "./Lead";
import { Faq, Head, Hero, Terms } from "./ui";
import s from "./site.module.css";

export default function Exhibit({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const l = from(lang);
  const options = [...STANDS.map((x) => `${x.name} (${x.price})`), ...OTHER_SPACES.map((x) => `${l(x.name)} (${x.price})`)];

  return (
    <>
      <Hero
        eyebrow={t("Expositores 2027", "Exhibitors 2027")}
        title={t("Presenta tus proyectos frente al mar.", "Present your projects facing the sea.")}
        text={t("Stands montados desde US$5,000 para presentar tu empresa a compradores e inversionistas. 21 al 25 de enero de 2027 en Playa Punta Popy, Las Terrenas.", "Ready-built stands from US$5,000 to put your company in front of buyers and investors. January 21–25, 2027 at Playa Punta Popy, Las Terrenas.")}
        img={shot("img_4116")}
        alt={t("Visitantes en un stand", "Visitors at a stand")}
      >
        <div className={s.actions}>
          <a className={`${s.btn} ${s.primary}`} href="#enquiry" data-event="exhibit_cta">{t("Solicitar un stand", "Request a stand")}</a>
          <a className={`${s.btn} ${s.light}`} href={`${ASSETS}/brochure-${docLang(lang)}.pdf`} download data-event="brochure_download">{t("Folleto de expositores (PDF)", "Exhibitor brochure (PDF)")}</a>
        </div>
      </Hero>

      <section className={s.section}>
        <Head kicker={t("Por qué exponer", "Why exhibit")} title={t("Contactos que se pueden mirar a los ojos", "Leads you can look in the eye")} />
        <ol className={s.numbered}>
          <li><h3>{t("Contactos", "Leads")}</h3><p>{t("Compradores e inversionistas nacionales e internacionales.", "Local and international buyers and investors.")}</p></li>
          <li><h3>{t("Proyectos", "Projects")}</h3><p>{t("Presentaciones, preventas y open house privado.", "Presentations, pre-sales and private open house.")}</p></li>
          <li><h3>{t("Visibilidad", "Visibility")}</h3><p>{t("Frente al mar, en el recorrido principal del festival.", "Facing the sea, on the festival’s main route.")}</p></li>
          <li><h3>{t("Público", "Audience")}</h3><p>{t("Proyección de 3,000 visitantes al día, con entrada gratis.", "A projected 3,000 visitors a day, with free entry.")}</p></li>
        </ol>
      </section>

      <section className={s.section}>
        <Gallery lang={lang} className={s.strip} pick={["img_4357", "img_4071", "img_4297", "img_4217"]} />
      </section>

      <section className={s.section} id="stands">
        <Head kicker={t("Stands", "Stands")} title={t("Elige tu tamaño", "Choose your size")} text={t("Todos con 2 m de fondo. Incluyen panelería impresa, cenefa frontal, counter de 1 m, silla alta, tomacorriente y luces en riel.", "All 2 m deep. They include printed panels, front fascia, 1 m counter, high chair, power outlet and track lighting.")} />
        <ul className={s.stands}>
          {STANDS.map((stand, i) => (
            <li key={stand.id}>
              <img src={photo(`stand-${i + 1}-900`)} alt={`${t("Ilustración", "Illustration")}: ${stand.name}`} loading="lazy" />
              {/* Front view drawn to scale */}
              <div className={s.scale}><span style={{ width: `${(parseInt(stand.id) / 6) * 100}%` }}>{parseInt(stand.id)} m</span></div>
              <h3>{stand.name}</h3>
              <p className={s.price}>{stand.price}</p>
              <p>{stand.area} · {l(stand.text)}</p>
              <Choose className={`${s.btn} ${s.dim}`} value={`${stand.name} (${stand.price})`} label={t("Elegir", "Choose")} />
            </li>
          ))}
        </ul>
        <p className={s.small}>{t("Ilustraciones publicadas por la organización, no fotos de stands construidos.", "Illustrations published by the organiser, not photos of built stands.")}</p>
      </section>

      <section className={s.section}>
        <Head kicker={t("Gastronomía y mercado", "Food and marketplace")} title={t("Otras formas de estar", "Other ways to take part")} />
        <ul className={s.list}>
          {OTHER_SPACES.map((x) => (
            <li key={x.name[1]}>
              <h3>{l(x.name)} · {x.price}</h3>
              <p>{l(x.text)}</p>
              <Choose className={s.textLink} value={`${l(x.name)} (${x.price})`} label={t("Me interesa →", "I’m interested →")} />
            </li>
          ))}
        </ul>
      </section>

      <section className={s.section}>
        <Head kicker={t("Plano", "Floor plan")} title={t("Dónde estará tu stand", "Where your stand will be")} />
        <div className={s.placeholder}>{t("El plano del recinto se publicará aquí. Consulta a la organización qué espacios están disponibles.", "The floor plan will be published here. Ask the organiser which spaces are available.")}</div>
      </section>

      <section className={s.section} id="enquiry">
        <div className={s.split}>
          <div>
            <Head kicker={t("Cómo reservar", "How booking works")} title={t("Tres pasos", "Three steps")} />
            <ol className={s.steps}>
              <li>{t("Elige tu espacio y envía la consulta.", "Choose your space and send the enquiry.")}</li>
              <li>{t("La organización confirma disponibilidad y envía las instrucciones de pago.", "The organiser confirms availability and sends payment instructions.")}</li>
              <li>{t("Con el 50 % queda reservado.", "A 50% deposit books it.")}</li>
            </ol>
            <ul className={s.contactList}>
              <li><a href={wa(t("Hola, quiero información sobre los stands.", "Hello, I would like information about the stands."))} data-event="whatsapp_click">WhatsApp {CONTACT.phone}</a></li>
              <li><a href={`mailto:${CONTACT.email}?subject=Stand`} data-event="email_click">{CONTACT.email}</a></li>
            </ul>
            <Terms lang={lang} />
          </div>
          <Lead lang={lang} kind="exhibit" options={options} />
        </div>
      </section>

      <section className={s.section}>
        <Faq
          items={[
            [t("¿Hay cargos adicionales?", "Are there extra charges?"), t("Solo el ITBIS. Servicios opcionales, como pantallas o mobiliario extra, se cotizan aparte si los pides.", "Only ITBIS. Optional services such as screens or extra furniture are quoted separately if you ask for them.")],
            [t("¿Puedo montar mi propio stand?", "Can I set up my own stand?"), t("Sí, con el stand libre: techo, piso, luz y tomacorriente incluidos.", "Yes, with the open stand: roof, floor, light and power included.")],
            [t("¿Qué necesita un negocio de comida?", "What does a food business need?"), t("Trae su personal, productos y equipo. Electricidad de alta potencia, agua y refrigeración se revisan aparte.", "It brings its own staff, products and equipment. High-power electricity, water and refrigeration are reviewed separately.")],
          ]}
        />
      </section>
    </>
  );
}

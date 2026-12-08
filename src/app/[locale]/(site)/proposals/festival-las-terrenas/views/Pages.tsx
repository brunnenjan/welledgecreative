/* eslint-disable @next/next/no-img-element */
import { CONTACT, PRESS, shot } from "../data";
import { ASSETS, from, photo, pick, site, type Lang } from "../i18n";
import Activities from "./Activities";
import Gallery from "./Gallery";
import Lead from "./Lead";
import President from "./President";
import Worlds from "./Worlds";
import { Faq, Head, Hero, Partners } from "./ui";
import s from "./site.module.css";

export function Programme({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const days = [t("Jue 21", "Thu 21"), t("Vie 22", "Fri 22"), t("Sáb 23", "Sat 23"), t("Dom 24", "Sun 24"), t("Lun 25", "Mon 25")];
  return (
    <>
      <Hero
        eyebrow={t("Programa y experiencias", "Programme and experiences")}
        title={t("Sesenta horas frente al mar.", "Sixty hours by the sea.")}
        text={t("Conferencias, negocios, música, sabor, deporte y familia del 21 al 25 de enero de 2027.", "Talks, business, music, food, sport and family from January 21 to 25, 2027.")}
        img={shot("img_4366")}
        alt={t("Escenario del festival", "Festival stage")}
      >
        <div className={s.actions}>
          <a className={`${s.btn} ${s.primary}`} href={site(lang, "visit", "register")}>{t("Registro gratis", "Register for free")}</a>
        </div>
      </Hero>
      <section className={s.section}>
        <Head kicker={t("Los cinco días", "The five days")} title={t("Cada día", "Every day")} />
        <ol className={s.days}>
          {days.map((d) => (
            <li key={d}>
              <strong>{d}</strong>
              <span>{t("20 reconocimientos", "20 awards")}</span>
              <span>{t("2 países invitados", "2 guest countries")}</span>
            </li>
          ))}
        </ol>
      </section>
      <section className={s.section}>
        <Head kicker={t("Actividades", "Activities")} title={t("Filtra por interés", "Filter by interest")} />
        <Activities lang={lang} />
      </section>
    </>
  );
}

export function Visit({ lang }: { lang: Lang }) {
  const t = pick(lang);
  return (
    <>
      <Hero
        eyebrow={t("Visítanos", "Visit")}
        title={t("Entrada gratis. Cinco días de Caribe.", "Free entry. Five days of Caribbean.")}
        text={t("Descubre propiedades, disfruta conciertos, sabores y deporte con tu familia. 21 al 25 de enero de 2027 en Playa Punta Popy, Las Terrenas.", "Discover properties, enjoy concerts, food and sport with your family. January 21–25, 2027 at Playa Punta Popy, Las Terrenas.")}
        img={photo("beach-sail-s")}
        alt={t("Costa de Samaná desde el aire", "Samaná coast from above")}
      >
        <div className={s.actions}>
          <a className={`${s.btn} ${s.primary}`} href="#register">{t("Registrarme gratis", "Register for free")}</a>
          <a className={`${s.btn} ${s.light}`} href={site(lang, "programme")}>{t("Ver el programa", "See the programme")}</a>
        </div>
      </Hero>
      <section className={s.section} id="experience">
        <Head kicker={t("Actividades", "Activities")} title={t("Qué puedes vivir", "What you can experience")} />
        <Worlds lang={lang} />
        <a className={s.textLink} href={site(lang, "programme")}>{t("Ver todo el programa", "See the full programme")} →</a>
      </section>
      <section className={s.section}>
        <Gallery lang={lang} className={s.strip} pick={["img_4053", "img_4163", "img_4392", "img_4217"]} />
        <p className={s.small}>{t("Fotos de la 1.ª edición.", "Photos from the 1st edition.")}</p>
      </section>
      <section className={s.section}>
        <Head kicker={t("En familia y VIP", "Family and VIP")} title={t("Para disfrutarlo a tu manera", "Enjoy it your way")} />
        <div className={s.pair}>
          <div><h3>{t("Zona infantil", "Kids’ zone")}</h3><p>{t("Supervisada. Primera hora gratis, después RD$500 por niño al día. Comida y bebida aparte.", "Supervised. First hour free, then RD$500 per child per day. Food and drinks extra.")}</p></div>
          <div><h3>{t("Sabores", "Food")}</h3><p>{t("Food court, mercadillo hippie y la cultura de 10 países invitados.", "Food court, hippie market and the culture of 10 guest countries.")}</p></div>
          <div><h3>{t("¿La próxima Reina?", "The next Queen?")}</h3><p>{t("Casting virtual para jóvenes de 17 a 25 años nacidas en Samaná. Cierra el 10 de enero de 2027.", "Online casting for women aged 17 to 25 born in Samaná. Closes January 10, 2027.")} <a href={site(lang, "queen")}>{t("Inscribirse →", "Join →")}</a></p></div>
          <div><h3>{t("Pase VIP de un día · US$500", "One-day VIP pass · US$500")}</h3><p>{t("VIP Lounge, comida principal, snack, aperitivos y 4 bebidas alcohólicas seleccionadas. Acceso al área infantil.", "VIP Lounge, main meal, snack, appetisers and 4 selected alcoholic drinks. Kids’ area included.")}</p></div>
          <div><h3>{t("Palco VIP · US$10,000", "VIP box · US$10,000")}</h3><p>{t("Para 10 personas, frente al escenario, con baños privados y servicio. 12 palcos en total.", "For 10 people, in front of the stage, with private restrooms and service. 12 boxes in total.")}</p></div>
        </div>
      </section>
      <section className={s.section} id="register">
        <Head kicker={t("Registro", "Registration")} title={t("Consigue tu acreditación", "Get your accreditation")} text={t("La entrada es gratis. Elige una de las dos formas de registrarte.", "Entry is free. Choose one of two ways to register.")} />
        <div className={s.actions}>
          <a className={`${s.btn} ${s.primary}`} href={CONTACT.eventbrite} target="_blank" rel="noopener noreferrer" data-event="register_cta">{t("Registro rápido en Eventbrite", "Quick registration on Eventbrite")}</a>
          <a className={`${s.btn} ${s.ghost}`} href={t(CONTACT.registerEs, CONTACT.registerEn)} target="_blank" rel="noopener noreferrer" data-event="register_cta">{t("Formulario del festival", "Festival form")}</a>
        </div>
      </section>
      <section className={s.section} id="travel">
        <Head kicker={t("Cómo llegar", "Getting there")} title="Playa Punta Popy" />
        <div className={s.pair}>
          <div><h3>≈ 2 h 30</h3><p>{t("Desde Santo Domingo o el aeropuerto Las Américas (SDQ), por la Autopista del Nordeste.", "From Santo Domingo or Las Américas airport (SDQ), via the Autopista del Nordeste.")}</p></div>
          <div><h3>≈ 1 h</h3><p>{t("Desde el aeropuerto El Catey (AZS), el más cercano.", "From El Catey airport (AZS), the closest.")}</p></div>
        </div>
        <div className={s.views}>
          {([
            ["dest-bay-aerial", t("Costa de Las Terrenas desde el aire", "The Las Terrenas coast from above")],
            ["dest-beach-aerial-s", t("Playa desde el aire", "Beach from above")],
            ["dest-coast-palms-s", t("Palmeras en la costa", "Palm trees on the coast")],
            ["dest-sunset-coast", t("Atardecer en la costa", "Sunset on the coast")],
          ] as const).map(([name, alt]) => <img key={name} src={photo(name)} alt={alt} loading="lazy" />)}
        </div>
        <p className={s.small}>{t("Fotos de la región, no del recinto del festival.", "Photos of the region, not of the festival grounds.")}</p>
        <a className={s.textLink} href={CONTACT.map} target="_blank" rel="noopener noreferrer">{t("Abrir el mapa →", "Open the map →")}</a>
      </section>
      <section className={s.section}>
        <Faq
          items={[
            [t("¿La entrada es gratis?", "Is entry free?"), t("Sí, para todos, los cinco días.", "Yes, for everyone, all five days.")],
            [t("¿Hay excursiones?", "Are there excursions?"), t("Excursiones por tierra y mar y paseos en catamarán, con reserva.", "Land and sea excursions and catamaran trips, with booking.")],
            [t("¿Quién organiza?", "Who organises it?"), t("FEDE Real Estate, dirigida por Fede Busquets.", "FEDE Real Estate, led by Fede Busquets.")],
          ]}
        />
      </section>
    </>
  );
}

export function About({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const l = from(lang);
  return (
    <>
      <President lang={lang} main />
      <section className={s.section} id="gallery">
        <Head kicker={t("1.ª edición", "1st edition")} title={t("La primera edición en imágenes", "The first edition in pictures")} text={t("Fotografías reales del 9 y 10 de mayo de 2026.", "Real photographs from May 9 and 10, 2026.")} />
        <Gallery lang={lang} />
      </section>
      <Partners lang={lang} />
      <section className={s.section} id="press">
        <Head kicker={t("Prensa", "Press")} title={t("Lo que se ha publicado", "What has been published")} />
        <ul className={s.press}>
          {PRESS.map((p) => (
            <li key={p.url}>
              <a href={p.url} target="_blank" rel="noopener noreferrer" lang="es">
                <em>{p.outlet} · {l(p.date)}</em>
                <span>{p.title}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className={s.actions}>
          <a className={`${s.btn} ${s.ghost}`} href={`${ASSETS}/logo2.png`} download>{t("Descargar logo (PNG)", "Download logo (PNG)")}</a>
          <a className={`${s.btn} ${s.ghost}`} href={CONTACT.instagram}>{t("Fotos y reels en Instagram", "Photos and reels on Instagram")}</a>
        </div>
      </section>
      <section className={s.section} id="enquiry">
        <div className={s.split}>
          <div>
            <Head kicker={t("Contacto", "Contact")} title={t("Escríbenos", "Write to us")} />
            <ul className={s.contactList}>
              <li><a href={`https://wa.me/${CONTACT.whatsapp}`}>Fede Busquets · {CONTACT.phone}</a></li>
              <li><a href="https://wa.me/18492582837">Digna Pimentel · {CONTACT.phone2}</a></li>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li>Calle Duarte (Plaza Galeno), Las Terrenas, Samaná</li>
            </ul>
          </div>
          <Lead lang={lang} kind="press" options={[]} />
        </div>
      </section>
    </>
  );
}

/* eslint-disable @next/next/no-img-element */
import { CONTACT } from "../data";
import { pick, type Lang } from "../i18n";
import Countdown from "./Countdown";
import { Faq } from "./ui";
import s from "./site.module.css";
import q from "./queen.module.css";

const Crown = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" />
  </svg>
);

/**
 * The Queen casting, built from the organiser's own casting page. Applications and candidate videos stay
 * there: applicants consented to publication on that page only, some are 17, and this unofficial draft
 * must not collect data.
 */
export default function Queen({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const list = (es: string, en: string) => t(es, en).split("|");
  const poster = (name: string) => `https://festivaldelasterrenas.com/assets/v2/reina/reina-${name}-1080.webp`;
  const out = { target: "_blank", rel: "noopener noreferrer" } as const;
  const apply = { href: CONTACT.queenApply, ...out, "data-event": "queen_apply" } as const;
  const chat = { href: CONTACT.queenWhatsapp, ...out, "data-event": "queen_whatsapp" } as const;
  const alt = t("Gráfica promocional del casting de la Reina", "Promotional graphic for the Queen casting");

  // The site's own buttons: outlined light on the dark bands, outlined ocean on light ones.
  const buttons = (dark: boolean) => (
    <div className={q.buttons}>
      <a className={`${s.btn} ${s.primary}`} {...apply}>{t("Inscríbete aquí", "Apply here")}</a>
      <a className={`${s.btn} ${dark ? s.light : s.ghost}`} {...chat}>{t("Escribe REINA por WhatsApp", "Send REINA on WhatsApp")}</a>
    </div>
  );

  const crowns = [
    [t("Reina", "Queen"), t("La corona principal del 2.º Festival.", "The main crown of the 2nd Festival.")],
    [t("Virreina", "Vice Queen"), t("Segunda corona de la Corte del Festival.", "Second crown of the Festival Court.")],
    [t("Princesa", "Princess"), t("Tercera corona de la Corte del Festival.", "Third crown of the Festival Court.")],
    [t("1.ª Dama de Honor", "1st Maid of Honour"), t("Cuarta corona de la Corte.", "Fourth crown of the Court.")],
    [t("2.ª Dama de Honor", "2nd Maid of Honour"), t("Quinta corona de la Corte.", "Fifth crown of the Court.")],
  ];

  const tips = [
    [t("Con tu celular", "Use your phone"), t("En vertical, a la altura de tus ojos.", "Upright, at eye level.")],
    [t("Luz natural", "Natural light"), t("Frente a una ventana o al aire libre.", "Facing a window or outdoors.")],
    [t("Fondo liso", "Plain background"), t("Una pared clara, sin objetos detrás.", "A light wall with nothing behind you.")],
    [t("Sin filtros", "No filters"), t("Queremos verte tal como eres.", "We want to see you as you are.")],
    [t("30 a 60 segundos", "30 to 60 seconds"), t("Corto, claro y con tu sonrisa.", "Short, clear and with your smile.")],
    [t("Preséntate", "Introduce yourself"), t("Tu nombre, edad, de dónde eres y por qué quieres ser la Reina.", "Your name, age, where you are from and why you want to be Queen.")],
  ];

  const dates = [
    ["1", t("nov", "Nov"), t("Abren las inscripciones", "Applications open"), t("Casting virtual por la web oficial o WhatsApp.", "Online casting via the official website or WhatsApp.")],
    ["10", t("ene", "Jan"), t("Cierre de inscripciones", "Applications close"), t("Último día para enviar fotos y video.", "Last day to send photos and video.")],
    ["20", t("ene", "Jan"), t("Presentación en Onnos", "Presentation at Onnos"), t("Presentación oficial del casting.", "Official presentation of the casting.")],
    ["21–25", t("ene", "Jan"), t("Elección en el escenario", "Election on stage"), t("Durante el Festival, en Playa Punta Popy.", "During the Festival, at Playa Punta Popy.")],
  ];

  return (
    <>
      <section className={q.hero}>
        <div>
          <p className={q.eyebrow}>{t("Convocatoria abierta · Casting virtual 2027", "Open call · Online casting 2027")}</p>
          <h1 className={q.title}>
            {t("La Reina", "The Queen")} <span>{t("del Festival", "of the Festival")}</span>
          </h1>
          <p className={q.you}>{t("¿Eres tú?", "Is it you?")}</p>
          <p className={q.lead}>{t("Buscamos a la Reina del 2.º Festival Internacional Inmobiliario de Las Terrenas. Si tienes entre 17 y 25 años y naciste en Samaná, inscríbete gratis desde tu celular.", "We are looking for the Queen of the 2nd Las Terrenas International Real Estate Festival. If you are 17 to 25 and were born in Samaná, apply for free from your phone.")}</p>
          <p className={q.closes}>{t("Las inscripciones cierran el", "Applications close on")} <b>{t("10 de enero de 2027", "January 10, 2027")}</b></p>
          <Countdown labels={list("días|horas|min|seg", "days|hours|min|sec")} />
          {buttons(true)}
          <p className={q.note}>{t("La inscripción se hace en la web oficial del festival, en español. Esta página no recoge datos.", "You apply on the official festival website, in Spanish. This page does not collect any data.")}</p>
        </div>
        <div className={q.frame}>
          <img src={poster("portada")} alt={alt} width={1080} height={1350} />
        </div>
      </section>

      <ul className={q.band}>
        {list("17 a 25 años|Nacidas en Samaná|Participación gratis|Con o sin experiencia", "Aged 17 to 25|Born in Samaná|Free to take part|With or without experience").map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>

      <section className={s.section} id="court">
        <header className={q.head}>
          <p>{t("Cinco coronas en juego", "Five crowns to win")}</p>
          <h2>{t("La Corte", "The Court")} <span>{t("del Festival", "of the Festival")}</span></h2>
          <p>{t("Se eligen en el escenario del Festival, del 21 al 25 de enero de 2027, frente al mar en Playa Punta Popy.", "Chosen on the Festival stage, January 21 to 25, 2027, by the sea at Playa Punta Popy.")}</p>
        </header>
        <div className={q.court}>
          <div className={q.frame}>
            <img src={poster("corte")} alt={alt} width={1080} height={1350} loading="lazy" />
          </div>
          <div>
            <ol className={q.crowns}>
              {crowns.map(([name, text]) => (
                <li key={name}>
                  <i><Crown /></i>
                  <div><h3>{name}</h3><p>{text}</p></div>
                </li>
              ))}
            </ol>
            <div className={q.prize}>
              <b>{t("¡Habrá grandes premios!", "There will be great prizes!")}</b>
              <span>{t("Desfila en el escenario del Festival, frente al mar.", "Walk the Festival stage, facing the sea.")}</span>
            </div>
          </div>
        </div>
      </section>

      <section className={s.section} id="requirements">
        <header className={q.head}>
          <h2>{t("¿Quién puede", "Who can")} <span>{t("participar?", "take part?")}</span></h2>
        </header>
        <div className={q.two}>
          <div className={q.card}>
            <ul className={q.stats}>
              <li><b>17–25</b><span>{t("años de edad", "years old")}</span></li>
              <li><b>{t("Gratis", "Free")}</b><span>{t("participación sin costo", "no cost to take part")}</span></li>
              <li><b>Samaná</b><span>{t("nacidas en la provincia", "born in the province")}</span></li>
              <li><b>{t("Todas", "Everyone")}</b><span>{t("con o sin experiencia", "with or without experience")}</span></li>
            </ul>
            <p className={q.label}>{t("Municipios y distritos", "Municipalities and districts")}</p>
            <ul className={q.towns}>
              {["Santa Bárbara de Samaná", "Las Terrenas", "Sánchez", "Arroyo Barril", "El Limón", "Las Galeras"].map((town) => (
                <li key={town}>{town}</li>
              ))}
            </ul>
          </div>
          <div className={q.card}>
            <h3>{t("Qué debo enviar", "What you need to send")}</h3>
            <ul className={q.checks}>
              {list(
                "Nombre, edad y municipio de nacimiento|Foto de rostro|Foto de perfil|Foto de cuerpo completo|Video de presentación de 30 a 60 segundos|Si tienes 17 años: datos de tu madre, padre o tutor",
                "Name, age and municipality of birth|A face photo|A profile photo|A full-length photo|A 30 to 60 second introduction video|If you are 17: details of a parent or guardian",
              ).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={s.section} id="video">
        <div className={q.video}>
          <div>
            <header className={q.head}>
              <p>{t("Tu video de presentación", "Your introduction video")}</p>
              <h2>{t("Tips para", "Tips for")} <span>{t("tu video", "your video")}</span></h2>
              <p>{t("No hace falta producción: lo importante eres tú.", "No production needed: what matters is you.")}</p>
            </header>
            <ul className={q.tips}>
              {tips.map(([name, text]) => (
                <li key={name}><h3>{name}</h3><p>{text}</p></li>
              ))}
            </ul>
          </div>
          <div className={q.frame}>
            <img src={poster("polaroid")} alt={alt} width={1080} height={1350} loading="lazy" />
          </div>
        </div>
        <p className={q.small}>{t("Gráficas promocionales de la organización, no son fotos de las participantes.", "Promotional graphics from the organiser, not photos of participants.")}</p>
      </section>

      <section className={s.section} id="dates">
        <header className={q.head}>
          <p>{t("Fechas clave", "Key dates")}</p>
          <h2>{t("Del casting", "From casting")} <span>{t("a la corona", "to crown")}</span></h2>
        </header>
        <ol className={q.timeline}>
          {dates.map(([day, month, title, text]) => (
            <li key={title}>
              <i><b>{day}</b>{month}</i>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={q.signup} id="apply">
        <p>{t("Inscripción gratis", "Free application")}</p>
        <h2>{t("Sube tus fotos y tu video", "Upload your photos and video")}</h2>
        <ol>
          <li><h3>{t("Tus datos", "Your details")}</h3><span>{t("Nombre, edad, municipio, WhatsApp y correo.", "Name, age, municipality, WhatsApp and email.")}</span></li>
          <li><h3>{t("Tus fotos", "Your photos")}</h3><span>{t("Rostro, perfil y cuerpo completo.", "Face, profile and full length.")}</span></li>
          <li><h3>{t("Tu video", "Your video")}</h3><span>{t("De 30 a 60 segundos, hasta 100 MB.", "30 to 60 seconds, up to 100 MB.")}</span></li>
        </ol>
        <p className={q.public}>{t("Tu video será público: aparece en la web oficial con tu primer nombre y tu municipio. Tus fotos y datos de contacto no se publican.", "Your video will be public: it appears on the official website with your first name and municipality. Your photos and contact details are not published.")}</p>
        {buttons(true)}
        <p className={q.note}>{t("El equipo del festival te contacta por WhatsApp.", "The festival team contacts you on WhatsApp.")}</p>
      </section>

      {/* The gallery as it will look. Faces, names and videos stay on the organiser's page until the
          candidates have agreed to be shown here: every tile opens that gallery directly. */}
      <section className={s.section} id="candidates">
        <header className={q.head}>
          <p>{t("Casting virtual 2027", "Online casting 2027")}</p>
          <h2>{t("Las", "The")} <span>{t("candidatas", "candidates")}</span></h2>
          <p>{t("Aquí aparecen los videos de presentación de las chicas inscritas. Toca uno para verlo con sonido en la web oficial.", "The introduction videos of the applicants appear here. Tap one to watch it with sound on the official website.")}</p>
        </header>
        <ul className={q.gallery}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <li key={n}>
              <a href={CONTACT.queenCandidates} {...out} aria-label={t("Ver los videos de las candidatas", "Watch the candidates’ videos")}>
                <Crown />
                <i aria-hidden="true">▶</i>
                <span>{t("Ver video", "Watch video")}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className={q.small}>{t("Vista de galería del borrador: los videos se mostrarán aquí cuando las candidatas lo autoricen.", "Gallery preview in this draft: the videos will show here once the candidates agree to it.")}</p>
      </section>

      <section className={s.section}>
        <header className={q.head}>
          <p>{t("Preguntas frecuentes", "Frequently asked questions")}</p>
          <h2>{t("Todo sobre", "All about")} <span>{t("el casting", "the casting")}</span></h2>
        </header>
        <Faq
          items={[
            [t("¿Cuánto cuesta participar en el casting?", "How much does the casting cost?"), t("Nada. La inscripción y la participación en el casting virtual son gratis.", "Nothing. Applying and taking part in the online casting are free.")],
            [t("¿Quién puede inscribirse?", "Who can apply?"), t("Mujeres de 17 a 25 años nacidas en Santa Bárbara de Samaná, Las Terrenas, Sánchez, Arroyo Barril, El Limón o Las Galeras, con o sin experiencia en pasarela.", "Women aged 17 to 25 born in Santa Bárbara de Samaná, Las Terrenas, Sánchez, Arroyo Barril, El Limón or Las Galeras, with or without runway experience.")],
            [t("¿Puedo participar si tengo 17 años?", "Can I take part if I am 17?"), t("Sí. Al inscribirte debes incluir el nombre, el parentesco y el teléfono de tu madre, padre o tutor, y confirmar que conoce y autoriza tu participación.", "Yes. Your application must include the name, relationship and phone number of a parent or guardian, and confirm that they know about and authorise your participation.")],
            [t("¿Hasta cuándo me puedo inscribir?", "Until when can I apply?"), t("Hasta el 10 de enero de 2027. La presentación en Onnos es el 20 de enero y la Corte se elige durante el Festival, del 21 al 25 de enero de 2027.", "Until January 10, 2027. The presentation at Onnos is on January 20 and the Court is chosen during the Festival, January 21 to 25, 2027.")],
            [t("¿Mi video se verá en la web?", "Will my video be on the website?"), t("Sí, en la web oficial, en «Las candidatas», con tu primer nombre y tu municipio. Tus fotos, teléfono y correo no se publican. Para retirarlo, escribe REINA al +1 (829) 977-0305.", "Yes, on the official website under “Las candidatas”, with your first name and municipality. Your photos, phone and email are not published. To have it removed, send REINA to +1 (829) 977-0305.")],
            [t("¿Y si el video no sube?", "What if my video will not upload?"), t("Escribe REINA al +1 (829) 977-0305 y envía ahí tus fotos y tu video. Si pesa más de 100 MB, grábalo de nuevo en 720p o 1080p.", "Send REINA to +1 (829) 977-0305 and share your photos and video there. If it is over 100 MB, record it again in 720p or 1080p.")],
          ]}
        />
      </section>

      <section className={q.last}>
        <p className={q.you}>{t("¿Eres tú?", "Is it you?")}</p>
        <h2>{t("Tu corona te espera frente al mar.", "A crown is waiting by the sea.")}</h2>
        {buttons(false)}
      </section>
    </>
  );
}

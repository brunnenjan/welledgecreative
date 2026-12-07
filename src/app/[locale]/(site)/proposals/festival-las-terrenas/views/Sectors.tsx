"use client";

import { useState } from "react";
import { pick, type Lang } from "../i18n";
import Placements from "./Placements";
import { Choose } from "./Lead";
import s from "./site.module.css";

/** One presentation for every industry: pick yours, see why it fits and what it could look like. */
export default function Sectors({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const [i, setI] = useState(0);

  // name · why it may matter · activation idea · placement scene · label shown in the visual
  const sectors: [string, string, string, string, string][] = [
    [t("Banca y finanzas", "Banking and finance"), t("Quien piensa en comprar una propiedad suele preguntar cómo financiarla.", "People considering a property often ask how to finance it."), t("Rincón de asesoría y una charla sobre financiamiento.", "An advice corner and a talk on financing."), "stage", t("TU BANCO", "YOUR BANK")],
    [t("Desarrolladores", "Developers"), t("Un lugar para presentar proyectos y preventas cara a cara.", "A place to present projects and pre-sales face to face."), t("Presencia en la entrada y presentación en el escenario.", "Entrance presence and a slot on stage."), "entrance", t("TU PROYECTO", "YOUR PROJECT")],
    [t("Agencias internacionales", "International agencies"), t("Relaciones con proyectos locales y con otros profesionales.", "Relationships with local projects and other professionals."), t("Set de prensa y encuentros con desarrolladores.", "Press set and meetings with developers."), "photocall", t("TU AGENCIA", "YOUR AGENCY")],
    [t("Hotelería", "Hospitality"), t("Visitantes e invitados necesitan dónde alojarse y reunirse.", "Visitors and guests need places to stay and meet."), t("Alojamiento oficial o anfitrión del VIP Lounge.", "Official lodging or host of the VIP lounge."), "lounge", t("TU HOTEL", "YOUR HOTEL")],
    [t("Seguros", "Insurance"), t("Una propiedad, un viaje o una obra se aseguran.", "Property, travel and construction all need cover."), t("Asesoría en stand y señalización del registro.", "Stand advice and registration signage."), "sign", t("TU ASEGURADORA", "YOUR INSURER")],
    [t("Construcción", "Construction"), t("Desarrolladores y constructores reunidos en un mismo lugar.", "Developers and builders gathered in one place."), t("Muestra de materiales y charla técnica.", "Material showcase and a technical talk."), "entrance", t("TUS MATERIALES", "YOUR MATERIALS")],
    [t("Arquitectura e interiores", "Architecture and interiors"), t("Quien compra o desarrolla necesita diseñar.", "People who buy or develop need design."), t("Conferencia de diseño tropical y contenido para redes.", "A tropical design talk and social content."), "social", t("TU ESTUDIO", "YOUR STUDIO")],
    [t("Automotriz", "Automotive"), t("Presencia viva ante familias, residentes e inversionistas.", "A living presence before families, residents and investors."), t("Exhibición de vehículos y velas de playa.", "Vehicle display and beach flags."), "flags", t("TU MARCA AUTO", "YOUR CAR BRAND")],
    [t("Telecomunicaciones", "Telecoms"), t("Todo el público usa su teléfono durante cinco días.", "Every visitor uses a phone for five days."), t("Wi-Fi del evento y punto de carga.", "Event Wi-Fi and a charging point."), "sign", t("TU RED", "YOUR NETWORK")],
    [t("Marcas de consumo", "Consumer brands"), t("Conciertos, deporte y gastronomía junto al mar.", "Concerts, sport and food by the sea."), t("Escenario principal o activación en la playa.", "Main stage or a beach activation."), "flags", t("TU MARCA", "YOUR BRAND")],
    [t("Turismo", "Tourism"), t("Visitantes de fuera buscan qué hacer en la península.", "Visitors from elsewhere look for things to do on the peninsula."), t("Guía del destino y programa impreso.", "Destination guide and printed programme."), "print", t("TU EXCURSIÓN", "YOUR TOURS")],
    [t("Servicios internacionales", "International services"), t("Compradores extranjeros necesitan apoyo legal, fiscal y de gestión.", "Foreign buyers need legal, tax and management support."), t("Charla práctica para compradores extranjeros.", "A practical talk for foreign buyers."), "stage", t("TU FIRMA", "YOUR FIRM")],
  ];
  const [name, why, idea, scene, brand] = sectors[i];

  return (
    <div className={s.sectors}>
      <div className={s.sectorList} role="group" aria-label={t("Elige tu sector", "Choose your sector")}>
        {sectors.map(([label], n) => (
          <button key={label} type="button" aria-pressed={n === i} onClick={() => setI(n)}>{label}</button>
        ))}
      </div>
      <div className={s.sectorStage} aria-live="polite">
        <Placements lang={lang} only={[scene]} brand={brand} />
        <h3>{name}</h3>
        <p>{why}</p>
        <p><strong>{t("Idea de activación:", "Activation idea:")}</strong> {idea}</p>
        <Choose className={s.textLink} value={`${t("Alianza a medida", "Custom partnership")}`} label={t("Quiero explorar esta idea →", "Explore this idea →")} />
        <p className={s.small}>{t("Concepto sujeto a aprobación de la organización; los beneficios dependen del paquete acordado.", "A concept subject to organiser approval; benefits depend on the package agreed.")}</p>
      </div>
    </div>
  );
}

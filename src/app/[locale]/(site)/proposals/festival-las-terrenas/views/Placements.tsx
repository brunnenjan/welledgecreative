import { photo, pick, type Lang } from "../i18n";
import s from "./site.module.css";

const OCEAN = "#073f43";
const TURQ = "#009d9a";
const ORANGE = "#ff7820";
const CORAL = "#ef3158";
const SAND = "#f6f2e9";

function Label({ x, y, size = 30, fill = OCEAN, text }: { x: number; y: number; size?: number; fill?: string; text: string }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight="800" fill={fill} letterSpacing="1">
      {text}
    </text>
  );
}

function Photo({ name, dim = 0 }: { name: string; dim?: number }) {
  return (
    <>
      <image href={photo(name)} width="800" height="500" preserveAspectRatio="xMidYMid slice" />
      <rect width="800" height="500" fill={OCEAN} opacity={dim} />
    </>
  );
}

const Wave = ({ y, color }: { y: number; color: string }) => (
  <path d={`M0 ${y} C130 ${y - 40} 270 ${y + 40} 400 ${y} S670 ${y - 40} 800 ${y} V500 H0Z`} fill={color} />
);

/** Concept scenes of where a sponsor's brand could appear. Drawn illustrations over festival photos. */
export default function Placements({ lang, limit, only, brand: name }: { lang: Lang; limit?: number; only?: string[]; brand?: string }) {
  const t = pick(lang);
  const brand = name ?? t("TU MARCA", "YOUR BRAND");

  const scenes: [string, string, React.ReactNode][] = [
    ["entrance", t("Entrada principal", "Main entrance"), (
      <>
        <Photo name="hero-punta-popy-1600" />
        <rect x="130" y="150" width="46" height="330" fill={OCEAN} />
        <rect x="624" y="150" width="46" height="330" fill={OCEAN} />
        <rect x="110" y="90" width="580" height="110" fill={SAND} />
        <rect x="110" y="200" width="580" height="14" fill={ORANGE} />
        <Label x={400} y={135} size={24} text="2º FESTIVAL · LAS TERRENAS" />
        <Label x={400} y={180} size={36} fill={CORAL} text={brand} />
      </>
    )],
    ["stage", t("Escenario y pantalla LED", "Main stage and LED screen"), (
      <>
        <Photo name="hero-aerea-1-1600" dim={0.55} />
        <rect x="150" y="70" width="500" height="270" fill="#021f22" stroke="#999" strokeWidth="10" />
        <rect x="168" y="88" width="464" height="234" fill={TURQ} />
        <Label x={400} y={180} size={22} fill="#fff" text={t("PRESENTADO POR", "PRESENTED BY")} />
        <Label x={400} y={250} size={54} fill="#fff" text={brand} />
        <rect x="90" y="390" width="620" height="60" fill="#111" />
      </>
    )],
    ["flags", t("Velas de playa", "Beach flags"), (
      <>
        <Photo name="beach-bay-s" />
        <Wave y={430} color="#e9d9b8" />
        {[150, 400, 650].map((x, i) => (
          <g key={x}>
            <rect x={x - 62} y="90" width="6" height="370" fill="#444" />
            <path d={`M${x - 56} 90 C${x + 60} 95 ${x + 66} 200 ${x + 30} 380 L${x - 56} 340Z`} fill={[ORANGE, SAND, CORAL][i]} />
            <text transform={`translate(${x - 10} 225) rotate(90)`} textAnchor="middle" fontSize="28" fontWeight="800" fill={i === 1 ? OCEAN : "#fff"}>{brand}</text>
          </g>
        ))}
      </>
    )],
    ["photocall", t("Photocall y set de prensa", "Photocall and press set"), (
      <>
        <rect width="800" height="500" fill={SAND} />
        {[0, 1, 2, 3, 4].map((row) =>
          [0, 1, 2, 3].map((col) => (
            <Label key={`${row}-${col}`} x={110 + col * 195 + (row % 2) * 60} y={80 + row * 90} size={22} fill={(row + col) % 2 ? OCEAN : CORAL} text={(row + col) % 2 ? "LAS TERRENAS" : brand} />
          )),
        )}
        <rect y="440" width="800" height="60" fill={OCEAN} />
      </>
    )],
    ["lounge", t("VIP Lounge", "VIP lounge"), (
      <>
        <Photo name="palmeras-900" />
        <path d="M110 190 L400 80 L690 190Z" fill={SAND} />
        <rect x="140" y="190" width="10" height="250" fill={OCEAN} />
        <rect x="650" y="190" width="10" height="250" fill={OCEAN} />
        <rect x="260" y="190" width="280" height="70" fill={OCEAN} />
        <Label x={400} y={236} size={28} fill="#fff" text={`VIP · ${brand}`} />
        <rect x="200" y="370" width="180" height="70" rx="16" fill={TURQ} />
        <rect x="420" y="370" width="180" height="70" rx="16" fill={ORANGE} />
      </>
    )],
    ["social", t("Redes y campaña digital", "Social and digital campaign"), (
      <>
        <rect width="800" height="500" fill={OCEAN} />
        <rect x="240" y="30" width="320" height="440" rx="28" fill="#fff" />
        <image href={photo("beach-bay-s")} x="256" y="90" width="288" height="288" preserveAspectRatio="xMidYMid slice" />
        <Label x={400} y={70} size={18} text="@festivaldelasterrenas" />
        <rect x="256" y="318" width="288" height="60" fill={ORANGE} />
        <Label x={400} y={357} size={24} text={`+ ${brand}`} />
        <Label x={400} y={425} size={18} text={t("Reel colaborativo", "Collaborative reel")} />
      </>
    )],
    ["print", t("Programa impreso", "Printed programme"), (
      <>
        <rect width="800" height="500" fill="#d9cfbb" />
        <g transform="rotate(-6 400 250)">
          <rect x="240" y="40" width="320" height="420" fill="#fff" />
          <image href={photo("beach-sail-s")} x="240" y="40" width="320" height="220" preserveAspectRatio="xMidYMid slice" />
          <Label x={400} y={310} size={30} text={t("PROGRAMA", "PROGRAMME")} />
          <Label x={400} y={342} size={17} fill={TURQ} text="21–25 · 01 · 2027" />
          <rect x="280" y="375" width="240" height="56" fill={SAND} />
          <Label x={400} y={412} size={24} fill={CORAL} text={brand} />
        </g>
      </>
    )],
    ["sign", t("Señalización y registro", "Signage and registration"), (
      <>
        <Photo name="hero-punta-popy-1600" dim={0.45} />
        <rect x="250" y="130" width="300" height="250" fill={SAND} />
        <rect x="250" y="130" width="300" height="60" fill={TURQ} />
        <Label x={400} y={171} size={26} fill="#fff" text={t("REGISTRO", "REGISTRATION")} />
        <Label x={400} y={265} size={20} text={t("Con el apoyo de", "Supported by")} />
        <Label x={400} y={320} size={36} fill={CORAL} text={brand} />
        <rect x="390" y="380" width="20" height="120" fill="#333" />
      </>
    )],
  ];

  return (
    <div className={s.placements}>
      {scenes.filter(([id]) => !only || only.includes(id)).slice(0, limit).map(([id, name, art]) => (
        <figure key={id}>
          <svg viewBox="0 0 800 500" role="img" aria-label={`${name}: ${t("concepto", "concept")}`}>{art}</svg>
          <figcaption>
            {name}
            <span>{t("Concepto", "Concept")}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

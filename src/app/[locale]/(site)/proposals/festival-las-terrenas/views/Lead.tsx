"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CONTACT, wa } from "../data";
import { pick, type Lang } from "../i18n";
import s from "./site.module.css";

export type Kind = "sponsor" | "exhibit" | "press";

/** A link to the form that also preselects what the visitor was looking at. */
export function Choose({ value, label, className }: { value: string; label: string; className?: string }) {
  return (
    <a href="#enquiry" className={className} onClick={() => window.dispatchEvent(new CustomEvent("ft-interest", { detail: value }))}>
      {label}
    </a>
  );
}

/**
 * A short enquiry form. The draft has no mail server, so it writes the message and opens it in
 * WhatsApp or email, where the visitor presses send. Campaign parameters travel with it.
 */
export default function Lead({ lang, kind, options }: { lang: Lang; kind: Kind; options: string[] }) {
  const t = pick(lang);
  const [opened, setOpened] = useState(false);
  const [interest, setInterest] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const set = (e: Event) => setInterest((e as CustomEvent<string>).detail);
    window.addEventListener("ft-interest", set);
    // A link from another page can say what the visitor was looking at.
    const asked = new URLSearchParams(window.location.search).get("interest");
    const frame = requestAnimationFrame(() => asked && setInterest(asked));
    return () => {
      window.removeEventListener("ft-interest", set);
      cancelAnimationFrame(frame);
    };
  }, []);

  const heading = {
    sponsor: t("Pide tu propuesta de patrocinio", "Request a sponsorship proposal"),
    exhibit: t("Solicita tu stand", "Request your stand"),
    press: t("Consultas de prensa", "Press enquiries"),
  }[kind];

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const v = (name: string) => String(data.get(name) ?? "").trim();
    if (v("website_url")) return; // honeypot: only bots fill it

    const next: Record<string, string> = {};
    if (!v("name")) next.name = t("Escribe tu nombre.", "Enter your name.");
    if (!v("company")) next.company = t("Escribe tu empresa o medio.", "Enter your company or outlet.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) next.email = t("Escribe un correo válido.", "Enter a valid email.");
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      (e.currentTarget.elements.namedItem(first) as HTMLInputElement)?.focus();
      return;
    }

    const query = new URLSearchParams(window.location.search);
    const source = ["utm_source", "utm_medium", "utm_campaign"].map((k) => query.get(k)).filter(Boolean).join(" / ");
    const line = (label: string, value: string) => (value ? `\n${label}: ${value}` : "");
    const message =
      `${heading}` +
      line(t("Nombre", "Name"), v("name")) +
      line(t("Empresa", "Company"), v("company")) +
      line(t("Cargo", "Job title"), v("job")) +
      line(t("Correo", "Email"), v("email")) +
      line(t("Teléfono", "Phone"), v("phone")) +
      line(t("Sector", "Industry"), v("industry")) +
      line(t("Interés", "Interest"), v("interest")) +
      line(t("Presupuesto", "Budget"), v("budget")) +
      line(t("Preferencia", "Preferred"), v("reply")) +
      line(t("Mensaje", "Message"), v("message")) +
      line(t("Origen", "Source"), source || `${kind} page`);

    const by = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    if (by === "email") window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`${heading}: ${v("company")}`)}&body=${encodeURIComponent(message)}`;
    else window.open(wa(message), "_blank", "noopener");
    setOpened(true);
  }

  const field = (name: string, label: string, props: { type?: string; autoComplete?: string; required?: boolean } = {}) => (
    <label>
      <span>
        {label}
        {!props.required && <em> {t("(opcional)", "(optional)")}</em>}
      </span>
      <input name={name} type={props.type ?? "text"} autoComplete={props.autoComplete} aria-required={props.required} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${name}-error` : undefined} />
      {errors[name] && <small id={`${name}-error`} role="alert">{errors[name]}</small>}
    </label>
  );

  const select = (name: string, label: string, list: string[], value?: string, onChange?: (v: string) => void) => (
    <label>
      <span>
        {label}
        <em> {t("(opcional)", "(optional)")}</em>
      </span>
      <select name={name} {...(onChange ? { value, onChange: (e) => onChange(e.target.value) } : {})}>
        <option value="">{t("Elegir…", "Select…")}</option>
        {list.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );

  return (
    <form className={s.form} onSubmit={submit} noValidate>
      <h2>{heading}</h2>
      <div className={s.fields}>
        {field("name", t("Nombre completo", "Full name"), { required: true, autoComplete: "name" })}
        {field("company", kind === "press" ? t("Medio", "Outlet") : t("Empresa", "Company"), { required: true, autoComplete: "organization" })}
        {field("email", t("Correo", "Email"), { required: true, type: "email", autoComplete: "email" })}
        {field("phone", t("Teléfono o WhatsApp", "Phone or WhatsApp"), { type: "tel", autoComplete: "tel" })}
        {kind !== "press" && field("job", t("Cargo", "Job title"), { autoComplete: "organization-title" })}
        {kind !== "press" && field("industry", t("Sector", "Industry"))}
        {kind !== "press" && select("interest", t("Qué te interesa", "What interests you"), options, interest, setInterest)}
        {kind === "sponsor" && select("budget", t("Presupuesto aproximado", "Approximate budget"), [t("Hasta US$3,000", "Up to US$3,000"), "US$3,000 – 12,000", "US$12,000 – 30,000", t("Más de US$30,000", "Over US$30,000"), t("Aún no lo sé", "Not sure yet")])}
        {kind !== "press" && select("reply", t("Cómo te contactamos", "How should we reach you"), ["WhatsApp", t("Correo", "Email"), t("Quiero agendar una llamada", "I would like to schedule a call")])}
        <label className={s.wide}>
          <span>
            {t("Mensaje", "Message")}
            <em> {t("(opcional)", "(optional)")}</em>
          </span>
          <textarea name="message" rows={3} />
        </label>
        <label className={s.trap} aria-hidden="true">
          Website
          <input name="website_url" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {kind !== "press" && (
        <ol className={s.next}>
          <li>{t("Tu mensaje llega al equipo del festival.", "Your message reaches the festival team.")}</li>
          <li>{t("Una persona te contacta para entender tu objetivo.", "A person contacts you to understand your goal.")}</li>
          <li>{kind === "sponsor" ? t("Recibes una propuesta escrita con disponibilidad y condiciones.", "You receive a written proposal with availability and terms.") : t("Recibes disponibilidad e instrucciones de pago por escrito.", "You receive availability and payment instructions in writing.")}</li>
        </ol>
      )}
      <div className={s.send}>
        <button type="submit" value="whatsapp" className={`${s.btn} ${s.primary}`} data-event={`${kind}_enquiry`}>
          {t("Enviar por WhatsApp", "Send by WhatsApp")}
        </button>
        <button type="submit" value="email" className={`${s.btn} ${s.ghost}`} data-event={`${kind}_enquiry`}>
          {t("Enviar por correo", "Send by email")}
        </button>
      </div>
      <p className={s.small} role="status">
        {opened
          ? t("Tu mensaje está listo en WhatsApp o en tu correo. Pulsa enviar allí.", "Your message is ready in WhatsApp or your mail app. Press send there.")
          : t("Se abre tu mensaje ya escrito. Nada se envía hasta que pulses enviar.", "Your message opens already written. Nothing is sent until you press send.")}
      </p>
    </form>
  );
}

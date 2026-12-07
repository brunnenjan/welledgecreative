/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef, useState } from "react";
import { pick, type Lang } from "../i18n";
import s from "./site.module.css";

const PHOTOS = ["ed1-img_", "/pack/", "/w/hero-", "beach-", "/reina/"].map((part) => `main section img[src*="${part}"]`).join(",");

type Shot = { src: string; alt: string };

/** Any photograph opens large and whole; the arrows walk through the photos of the same section. */
export default function Lightbox({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const open = t("Ampliar foto", "Enlarge photo");
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const [shots, setShots] = useState<Shot[]>([]);
  const [i, setI] = useState(0);

  useEffect(() => {
    const images = [...document.querySelectorAll<HTMLImageElement>(PHOTOS)].filter((img) => !img.closest("a, dialog"));
    for (const img of images) {
      img.tabIndex = 0;
      img.dataset.zoom = "";
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", img.alt ? `${open}: ${img.alt}` : open);
    }
    const show = (event: Event) => {
      const img = (event.target as Element).closest?.<HTMLImageElement>("img[data-zoom]");
      if (!img) return;
      if (event instanceof KeyboardEvent) {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
      }
      const group = [...img.closest("section")!.querySelectorAll<HTMLImageElement>("img[data-zoom]")];
      setShots(group.map((g) => ({ src: g.currentSrc || g.src, alt: g.alt || g.closest("article")?.querySelector("h3")?.textContent || "" })));
      setI(group.indexOf(img));
      dialog.current?.showModal();
    };
    document.addEventListener("click", show);
    document.addEventListener("keydown", show);
    return () => {
      document.removeEventListener("click", show);
      document.removeEventListener("keydown", show);
    };
  }, [open]);

  const step = (by: number) => setI((now) => (now + by + shots.length) % shots.length);
  const current = shots[i];
  const many = shots.length > 1;

  return (
    <dialog
      ref={dialog}
      className={s.lightbox}
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      onKeyDown={(e) => (e.key === "ArrowLeft" ? step(-1) : e.key === "ArrowRight" ? step(1) : undefined)}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const moved = e.changedTouches[0].clientX - touch.current;
        if (many && Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
      }}
    >
      <button type="button" className={s.lightboxClose} onClick={() => dialog.current?.close()} aria-label={t("Cerrar", "Close")}>×</button>
      {current && (
        <figure>
          <img src={current.src} alt={current.alt} />
          <figcaption>
            {current.alt}
            {many && <span>{`${i + 1} / ${shots.length}`}</span>}
          </figcaption>
        </figure>
      )}
      {many && (
        <div>
          <button type="button" onClick={() => step(-1)} aria-label={t("Anterior", "Previous")}>←</button>
          <button type="button" onClick={() => step(1)} aria-label={t("Siguiente", "Next")}>→</button>
        </div>
      )}
    </dialog>
  );
}

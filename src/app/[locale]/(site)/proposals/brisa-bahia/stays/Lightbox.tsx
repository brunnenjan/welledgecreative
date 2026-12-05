"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Photo } from "./photos";
import s from "./stays.module.css";

export type Open = { photos: Photo[]; index: number } | null;

/** One picture at a time, large: arrows, keyboard and swipe. */
export default function Lightbox({ open, onClose }: { open: Open; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const start = useRef(0);

  useEffect(() => {
    if (!open) return;
    setIndex(open.index);
    ref.current?.showModal();
  }, [open]);

  const count = open?.photos.length ?? 0;
  const go = (d: number) => count && setIndex((i) => (i + d + count) % count);
  const photo = open?.photos[index];

  return (
    <dialog
      ref={ref}
      className={s.light}
      aria-label="Photos"
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const d = e.changedTouches[0].clientX - start.current;
        if (Math.abs(d) > 50) go(d < 0 ? 1 : -1);
      }}
    >
      {photo && (
        <>
          <div className={s.lightStage}>
            <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="100vw" />
          </div>
          <p>
            {photo.alt} <span>{index + 1} / {count}</span>
          </p>
          <button type="button" className={s.prev} onClick={() => go(-1)} aria-label="Previous photo">‹</button>
          <button type="button" className={s.next} onClick={() => go(1)} aria-label="Next photo">›</button>
          <button type="button" className={s.lightClose} onClick={() => ref.current?.close()} aria-label="Close">×</button>
        </>
      )}
    </dialog>
  );
}

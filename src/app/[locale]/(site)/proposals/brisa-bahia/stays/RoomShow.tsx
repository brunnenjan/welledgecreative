"use client";

import { useState } from "react";
import Image from "next/image";
import type { Photo } from "./photos";
import s from "./stays.module.css";

export type Choice = { id: string; name: string; line: string; facts: string[]; text: string; max: number; photos: Photo[] };

/** One kind of room, shown large: a main picture, the others to pick from, facts and the way to its dates. */
export default function RoomShow({ room, flip, onView, onPick }: { room: Choice; flip: boolean; onView: (index: number) => void; onPick: () => void }) {
  const [at, setAt] = useState(0);
  const main = room.photos[at];
  return (
    <article className={`${s.show} ${flip ? s.flip : ""}`}>
      <div className={s.showMedia}>
        <button type="button" className={s.showMain} onClick={() => onView(at)} aria-label={`Enlarge: ${main.alt}`}>
          <Image key={main.src} src={main.src} alt={main.alt} fill sizes="(max-width: 860px) 100vw, 760px" />
          <span>{room.photos.length} photos</span>
        </button>
        <div className={s.thumbs}>
          {room.photos.map((p, i) => (
            <button key={p.src} type="button" aria-pressed={i === at} aria-label={p.alt} onClick={() => setAt(i)}>
              <Image src={p.src} alt="" fill sizes="120px" />
            </button>
          ))}
        </div>
      </div>
      <div className={s.showText}>
        <small>{room.line}</small>
        <h3>{room.name}</h3>
        <p>{room.text}</p>
        <ul>
          {room.facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <p className={s.rate}>Rate on request</p>
        <button type="button" className={s.pick} onClick={onPick}>Check availability</button>
      </div>
    </article>
  );
}

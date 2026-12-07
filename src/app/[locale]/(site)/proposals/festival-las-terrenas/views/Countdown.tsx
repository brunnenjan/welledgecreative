"use client";

import { useEffect, useState } from "react";
import q from "./queen.module.css";

// The published closing day, end of day in the Dominican Republic (UTC-4). A real deadline, nothing else.
const CLOSES = Date.parse("2027-01-10T23:59:59-04:00");

export default function Countdown({ labels }: { labels: string[] }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(CLOSES - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  if (left !== null && left <= 0) return null;
  const sec = Math.floor((left ?? 0) / 1000);
  const parts = [Math.floor(sec / 86400), Math.floor(sec / 3600) % 24, Math.floor(sec / 60) % 60, sec % 60];
  return (
    <ul className={q.countdown}>
      {parts.map((n, i) => (
        <li key={labels[i]}>
          <b>{left === null ? "··" : String(n).padStart(2, "0")}</b>
          <span>{labels[i]}</span>
        </li>
      ))}
    </ul>
  );
}

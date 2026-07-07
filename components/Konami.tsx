"use client";

import { useEffect } from "react";

const SEQ = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
  "b", "a",
];

const COLORS = ["#35e0c4", "#ffc857", "#ff6d4d", "#7cfc9a", "#ffffff"];

export default function Konami() {
  useEffect(() => {
    let idx = 0;

    const rain = () => {
      for (let i = 0; i < 40; i++) {
        const el = document.createElement("div");
        el.className = "cube-drop";
        el.style.left = `${Math.random() * 100}vw`;
        el.style.background = COLORS[i % COLORS.length];
        el.style.animationDuration = `${1.4 + Math.random() * 1.8}s`;
        el.style.animationDelay = `${Math.random() * 0.8}s`;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 4200);
      }
    };

    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      idx = key === SEQ[idx] ? idx + 1 : key === SEQ[0] ? 1 : 0;
      if (idx === SEQ.length) {
        idx = 0;
        rain();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return null;
}

"use client";

import { useLang } from "./LanguageProvider";

export default function Marquee() {
  const { dict: t } = useLang();
  const items = [...t.types, ...t.types, ...t.types, ...t.types];

  return (
    <div className="marquee overflow-hidden bg-ink py-4 text-cream">
      <div className="marquee-track">
        {items.map((label, i) => (
          <span
            key={i}
            className="flex items-center whitespace-nowrap px-6 font-display text-xl"
          >
            {label}
            <span className="ml-12 text-brick">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
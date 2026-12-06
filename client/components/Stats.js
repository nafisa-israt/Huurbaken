"use client";

import { useLang } from "./LanguageProvider";
import Counter from "./Counter";
import Reveal from "./Reveal";

export default function Stats() {
  const { dict: t } = useLang();

  return (
    <section className="bg-ink px-5 py-20 text-cream sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 text-center md:grid-cols-3">
        {t.stats.items.map((s, i) => (
          <Reveal key={i} delay={i * 120}>
            <p className="font-display text-6xl text-brick sm:text-7xl">
              <Counter value={s.value} prefix={s.prefix || ""} suffix={s.suffix || ""} />
            </p>
            <p className="mt-3 text-lg text-cream/75">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
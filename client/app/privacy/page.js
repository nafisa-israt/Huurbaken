"use client";

import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/Reveal";

export default function PrivacyPage() {
  const { dict: t } = useLang();
  const p = t.privacy;

  return (
    <div className="px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <h1 className="font-display text-4xl sm:text-5xl">{p.title}</h1>
        </Reveal>
        <div className="mt-10 space-y-8">
          {p.sections.map((s, i) => (
            <Reveal key={i} delay={i * 80}>
              <h2 className="font-display text-2xl">{s.h}</h2>
              <p className="mt-2 leading-relaxed text-ink/70">{s.p}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-12 rounded-2xl bg-sand px-5 py-4 text-sm text-ink/70">{p.note}</p>
      </div>
    </div>
  );
}
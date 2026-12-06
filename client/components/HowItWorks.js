"use client";

import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function HowItWorks() {
  const { dict: t } = useLang();

  return (
    <section id="how" className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHead eyebrow={t.how.eyebrow} title={t.how.title} />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {t.how.steps.map((s, i) => (
            <Reveal key={i} delay={i * 120} className="h-full">
              <div className="group h-full rounded-3xl border border-ink/10 bg-white/60 p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-ink/10">
                <span className="font-display text-6xl text-brick/70 transition group-hover:text-brick">
                  0{i + 1}
                </span>
                <h3 className="mt-6 font-display text-2xl">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
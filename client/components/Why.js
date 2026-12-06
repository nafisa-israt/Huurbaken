"use client";

import { KeyRound, Users, Zap, ShieldCheck } from "lucide-react";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const icons = [KeyRound, Users, Zap, ShieldCheck];

export default function Why() {
  const { dict: t } = useLang();

  return (
    <section id="why" className="bg-sand px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHead eyebrow={t.why.eyebrow} title={t.why.title} />
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {t.why.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={i} delay={(i % 2) * 120} className="h-full">
                <div className="group flex h-full gap-5 rounded-3xl bg-cream p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink text-cream transition duration-500 group-hover:rotate-6 group-hover:bg-brick">
                    <Icon size={26} />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink/70">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
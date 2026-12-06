"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Faq() {
  const { dict: t } = useLang();
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHead eyebrow={t.faq.eyebrow} title={t.faq.title} />
        <Reveal delay={120}>
          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {t.faq.items.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={i}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-display text-xl sm:text-2xl">{item.q}</span>
                    <Plus
                      size={26}
                      className={`shrink-0 text-brick transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl leading-relaxed text-ink/70">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
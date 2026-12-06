"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";

export default function AboutPage() {
  const { dict: t } = useLang();
  const a = t.about;

  return (
    <div className="px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <div className="mx-auto max-w-5xl">
        <SectionHead eyebrow={a.eyebrow} title={a.title} />
        <Reveal delay={100}>
          <p className="mt-8 max-w-3xl text-xl leading-relaxed text-ink/80">{a.intro}</p>
        </Reveal>
        <Reveal delay={150}>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink/70">{a.story}</p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {a.values.map((v, i) => (
            <Reveal key={i} delay={i * 120} className="h-full">
              <div className="h-full rounded-3xl border border-ink/10 bg-white/60 p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10">
                <h3 className="font-display text-2xl text-brick">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl bg-ink p-8 text-cream sm:flex-row sm:items-center sm:p-12">
            <h2 className="font-display text-3xl sm:text-4xl">{a.ctaTitle}</h2>
            <Link href="/#contact" className="btn-primary">
              {a.cta} <ArrowRight size={18} />
            </Link>
          </div>
        </Reveal>

        <p className="mt-8 text-sm text-ink/50">{a.note}</p>
      </div>
    </div>
  );
}
"use client";

import { ArrowRight } from "lucide-react";
import { useLang } from "./LanguageProvider";
import HeroArt from "./HeroArt";

export default function Hero() {
  const { dict: t } = useLang();

  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-24 lg:pt-40">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p
            className="fade-up inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/50 px-4 py-1.5 text-sm font-semibold"
            style={{ animationDelay: "100ms" }}
          >
            <span className="h-2 w-2 rounded-full bg-brick" />
            {t.hero.eyebrow}
          </p>

          <h1
            className="fade-up mt-6 font-display text-5xl leading-[1.02] sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "200ms" }}
          >
            {t.hero.titleA}{" "}
            <span className="relative inline-block text-brick">
              {t.hero.titleB}
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  className="draw"
                  pathLength="1"
                  d="M2 8 C60 2, 120 12, 180 5 S270 3, 298 7"
                  stroke="#C4562F"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p
            className="fade-up mt-8 max-w-xl text-lg leading-relaxed text-ink/75 sm:text-xl"
            style={{ animationDelay: "350ms" }}
          >
            {t.hero.sub}
          </p>

          <div
            className="fade-up mt-10 flex flex-col gap-4 sm:flex-row"
            style={{ animationDelay: "500ms" }}
          >
            <a href="#contact" className="btn-primary">
              {t.hero.cta} <ArrowRight size={18} />
            </a>
            <a href="#how" className="btn-ghost">
              {t.hero.secondary}
            </a>
          </div>

          <p
            className="fade-up mt-6 text-sm font-medium text-ink/60"
            style={{ animationDelay: "650ms" }}
          >
            {t.hero.note}
          </p>
        </div>

        <div
          className="fade-up relative mx-auto w-full max-w-md lg:max-w-none"
          style={{ animationDelay: "300ms" }}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-b-3xl rounded-t-[999px] bg-sand shadow-2xl shadow-ink/10">
            <HeroArt />
          </div>
          <div className="floaty absolute -left-2 bottom-12 sm:-left-6">
            <div className="-rotate-6 rounded-2xl bg-brick px-5 py-3 font-display text-lg text-cream shadow-xl">
              {t.hero.badge}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
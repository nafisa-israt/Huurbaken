"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { useLang } from "./LanguageProvider";

function LangSwitch({ lang, setLang }) {
  return (
    <div
      className="relative flex rounded-full border border-ink/15 bg-white/60 p-1 text-xs font-bold"
      role="group"
      aria-label="Language"
    >
      <span
        className={`absolute bottom-1 left-1 top-1 w-[calc(50%-4px)] rounded-full bg-ink transition-transform duration-300 ${
          lang === "en" ? "translate-x-full" : "translate-x-0"
        }`}
      />
      {["nl", "en"].map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`relative z-10 w-10 rounded-full py-1.5 uppercase transition-colors ${
            lang === l ? "text-cream" : "text-ink"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export default function Navbar() {
  const { lang, setLang, dict: t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/#how", label: t.nav.how },
    { href: "/#why", label: t.nav.why },
    { href: "/#faq", label: t.nav.faq },
    { href: "/about", label: t.nav.about },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-ink/10 bg-cream/90 py-3 backdrop-blur"
          : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="Huurbaken" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-semibold text-ink/80 transition hover:text-brick"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LangSwitch lang={lang} setLang={setLang} />
          <Link href="/#contact" className="btn-primary hidden !py-2.5 text-sm lg:inline-flex">
            {t.nav.cta}
          </Link>
          <button
            type="button"
            className="rounded-full p-2 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={t.nav.menu}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-ink/10 px-5 pb-6 pt-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-lg font-semibold hover:bg-sand"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="btn-primary mt-3"
            >
              {t.nav.cta}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
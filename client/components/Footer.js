"use client";

import Link from "next/link";
import Logo from "./Logo";
import { useLang } from "./LanguageProvider";

export default function Footer() {
  const { dict: t } = useLang();
  const f = t.footer;

  return (
    <footer className="border-t border-cream/10 bg-ink text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm text-cream/70">{f.tagline}</p>
          <p className="mt-4 text-sm text-cream/50">{f.city}</p>
        </div>
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-brick">
            {f.explore}
          </p>
          <ul className="space-y-2 text-cream/80">
            <li><Link className="hover:text-brick" href="/#how">{t.nav.how}</Link></li>
            <li><Link className="hover:text-brick" href="/#why">{t.nav.why}</Link></li>
            <li><Link className="hover:text-brick" href="/#faq">{t.nav.faq}</Link></li>
            <li><Link className="hover:text-brick" href="/about">{t.nav.about}</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-brick">
            {f.legal}
          </p>
          <ul className="space-y-2 text-cream/80">
            <li><Link className="hover:text-brick" href="/privacy">{f.privacy}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10 px-5 py-5 text-center text-sm text-cream/50">
        © {new Date().getFullYear()} Huurbaken. {f.rights} {f.fiction}
      </div>
    </footer>
  );
}
"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";

export default function NotFound() {
  const { dict: t } = useLang();

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-5 text-center">
      <p className="font-display text-8xl text-brick sm:text-9xl">404</p>
      <h1 className="mt-4 font-display text-3xl sm:text-4xl">{t.notFound.title}</h1>
      <p className="mt-3 max-w-md text-ink/70">{t.notFound.text}</p>
      <Link href="/" className="btn-primary mt-8">
        {t.notFound.back}
      </Link>
    </div>
  );
}
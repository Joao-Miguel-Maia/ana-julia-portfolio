"use client";

import { useLanguage } from "../lib/LanguageProvider";

export default function LanguageToggle() {
  const { lang, toggleLang, t, mounted } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t.language.toggle}
      title={t.language.toggle}
      className="inline-flex h-9 items-center gap-0 border border-[rgb(var(--border-soft))] bg-[rgb(var(--surface))] px-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--text-muted))] transition hover:border-[rgb(var(--text))]"
      suppressHydrationWarning
    >
      <span
        className={`px-2 py-1 transition ${
          mounted && lang === "pt"
            ? "bg-[rgb(var(--text))] text-[rgb(var(--bg))]"
            : ""
        }`}
      >
        PT
      </span>
      <span
        className={`px-2 py-1 transition ${
          mounted && lang === "en"
            ? "bg-[rgb(var(--text))] text-[rgb(var(--bg))]"
            : ""
        }`}
      >
        EN
      </span>
    </button>
  );
}

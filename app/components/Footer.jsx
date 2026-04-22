"use client";

import { ArrowUp, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "../lib/LanguageProvider";

const EMAIL = "anajulia31melo@gmail.com";
const LINKEDIN =
  "https://www.linkedin.com/in/ana-j%C3%BAlia-melo-a201a9340";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[rgb(var(--text))] bg-[rgb(var(--bg))]">
      <div className="container-wide">
        {/* assinatura editorial grande */}
        <div className="grid gap-8 border-b border-[rgb(var(--border-soft))] py-14 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <span className="meta">{t.footer.colofao}</span>
            <p className="mt-4 display-md text-4xl sm:text-5xl md:text-6xl">
              Ana Júlia{" "}
              <span className="italic-serif normal-case tracking-normal">
                Melo
              </span>
            </p>
            <p className="mt-4 meta text-[rgb(var(--text))]">{t.footer.role}</p>
          </div>

          <div className="flex items-center gap-3 md:col-span-4 md:justify-end">
            <a
              href={`mailto:${EMAIL}`}
              aria-label="Email"
              className="inline-flex h-10 w-10 items-center justify-center border border-[rgb(var(--text))] text-[rgb(var(--text))] transition hover:bg-[rgb(var(--text))] hover:text-[rgb(var(--bg))]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center border border-[rgb(var(--text))] text-[rgb(var(--text))] transition hover:bg-[rgb(var(--text))] hover:text-[rgb(var(--bg))]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="#top"
              aria-label={t.footer.backToTop}
              className="inline-flex h-10 w-10 items-center justify-center border border-[rgb(var(--text))] text-[rgb(var(--text))] transition hover:bg-[rgb(var(--text))] hover:text-[rgb(var(--bg))]"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 py-6 text-[11px] uppercase tracking-[0.22em] text-[rgb(var(--text-muted))] md:flex-row md:items-center">
          <span>
            © {year} Ana Júlia Melo — {t.footer.rights}
          </span>
          <span>{t.footer.place}</span>
        </div>
      </div>
    </footer>
  );
}

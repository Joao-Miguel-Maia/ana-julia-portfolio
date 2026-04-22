"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "../lib/LanguageProvider";

export default function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const LINKS = [
    { href: "#sobre", label: t.nav.about },
    { href: "#formacao", label: t.nav.education },
    { href: "#experiencia", label: t.nav.experience },
    { href: "#competencias", label: t.nav.skills },
    { href: "#exposicoes", label: t.nav.exhibitions },
    { href: "#explicacoes", label: t.nav.tutoring },
    { href: "#hobbies", label: t.nav.hobbies },
    { href: "#contacto", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled
          ? "border-b border-[rgb(var(--border-soft))] bg-[rgb(var(--bg))]/85 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="container-wide flex h-16 items-center justify-between">
        <Link
          href="#top"
          className="flex items-baseline gap-2 font-display text-sm font-bold uppercase tracking-[0.14em]"
          aria-label="Ana Júlia Melo"
        >
          <span>Ana Júlia Melo</span>
          <span className="hidden meta sm:inline">· Arquitetura</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[11px] font-medium uppercase tracking-[0.2em] text-[rgb(var(--text-muted))] transition hover:text-[rgb(var(--text))]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            className="inline-flex h-9 w-9 items-center justify-center border border-[rgb(var(--border-soft))] bg-[rgb(var(--surface))] lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-[rgb(var(--border-soft))] bg-[rgb(var(--bg))]/95 backdrop-blur-xl lg:hidden"
          >
            <nav className="container-wide flex flex-col gap-1 py-4">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 text-xs font-medium uppercase tracking-[0.2em] text-[rgb(var(--text-muted))] transition hover:text-[rgb(var(--text))]"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

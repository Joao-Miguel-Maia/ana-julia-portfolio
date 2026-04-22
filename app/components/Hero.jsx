"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "../lib/LanguageProvider";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between pt-24"
    >
      {/* barra meta topo */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="container-wide flex items-start justify-between gap-6 pb-8"
      >
        <div className="grid gap-1">
          <span className="meta">{t.hero.metaTop}</span>
          <span className="meta text-[rgb(var(--text))]">
            {t.hero.metaIndex}
          </span>
        </div>
        <div className="hidden text-right md:grid md:gap-1">
          <span className="meta">{t.hero.metaLocLabel}</span>
          <span className="meta text-[rgb(var(--text))]">
            {t.hero.metaLocValue}
          </span>
        </div>
      </motion.div>

      <div className="container-wide relative flex flex-1 items-center">
        <div className="grid w-full gap-10 md:grid-cols-12 md:gap-8">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.15 } },
            }}
            className="md:col-span-8"
          >
            <h1 className="display-xl">
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 40, skewY: 3 }}
                animate={{ opacity: 1, y: 0, skewY: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {t.hero.firstName}
              </motion.span>
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 40, skewY: 3 }}
                animate={{ opacity: 1, y: 0, skewY: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {t.hero.middleName}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 40, skewY: 3 }}
                animate={{ opacity: 1, y: 0, skewY: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block italic-serif text-[0.95em] normal-case tracking-normal"
              >
                {t.hero.lastName}
              </motion.span>
            </h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="mt-10 grid max-w-xl gap-6 md:grid-cols-2"
            >
              <div>
                <span className="meta">{t.hero.profileLabel}</span>
                <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--text))]">
                  {t.hero.profileText}
                </p>
              </div>
              <div>
                <span className="meta">{t.hero.focusLabel}</span>
                <ul className="mt-2 space-y-1 text-sm text-[rgb(var(--text))]">
                  {t.hero.focus.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <a href="#sobre" className="btn-solid group">
                {t.hero.ctaPrimary}
                <ArrowDown className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-y-0.5" />
              </a>
              <a href="#contacto" className="btn-outline">
                {t.hero.ctaSecondary}
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative md:col-span-4"
          >
            <figure className="group relative aspect-[3/4] w-full max-w-sm border border-[rgb(var(--text))] md:ml-auto">
              <Image
                src="/images/ana-julia.jpg"
                alt="Ana Júlia Melo"
                fill
                sizes="(max-width: 768px) 70vw, 320px"
                className="object-cover grayscale transition duration-[1200ms] ease-out group-hover:grayscale-0 group-hover:scale-[1.02]"
                priority
              />
              <figcaption className="absolute -bottom-6 left-0 right-0 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[rgb(var(--text-muted))]">
                <span>{t.hero.fig1}</span>
                <span>{t.hero.fig1Caption}</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>

      {/* ticker inferior — tipo magazine */}
      <div className="mt-20 overflow-hidden border-y border-[rgb(var(--text))] py-4">
        <div className="flex gap-12 whitespace-nowrap animate-ticker">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex shrink-0 items-center gap-12 pr-12">
              {t.hero.ticker.map((w, i) => (
                <span
                  key={`${k}-${i}`}
                  className="font-display text-sm font-bold uppercase tracking-[0.2em]"
                >
                  {w}
                  <span className="mx-6 text-[rgb(var(--text-muted))]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

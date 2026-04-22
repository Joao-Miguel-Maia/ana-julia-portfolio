"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "../lib/LanguageProvider";

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section
      id="experiencia"
      className="relative border-t border-[rgb(var(--text))] py-24 sm:py-32"
    >
      <div className="container-wide">
        <SectionHeading
          number={t.common.numbering.experience}
          kicker={t.experience.kicker}
          subtitle={t.experience.subtitle}
        />

        <div className="mt-16 grid-frame">
          {t.experience.items.map((it, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.65,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group grid gap-6 border-b border-[rgb(var(--border-soft))] py-12 transition-colors duration-300 hover:bg-[rgb(var(--surface))] md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-2">
                <motion.span
                  whileInView={{ scale: [0.6, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.08 + 0.2 }}
                  className="italic-serif text-5xl text-[rgb(var(--text-muted))]/70 transition-colors duration-500 group-hover:text-[rgb(var(--text))]"
                >
                  {it.index}
                </motion.span>
                <p className="mt-2 meta">{it.period}</p>
              </div>

              <div className="md:col-span-5">
                <h3 className="display-md text-3xl sm:text-4xl">{it.role}</h3>
                <p className="mt-2 meta text-[rgb(var(--text))]">
                  {it.company} — {it.location}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {it.tags.map((tag, ti) => (
                    <span
                      key={ti}
                      className="tag transition-colors duration-300 hover:border-[rgb(var(--text))] hover:text-[rgb(var(--text))]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <ul className="space-y-3 text-sm leading-relaxed text-[rgb(var(--text-muted))] md:col-span-5">
                {it.bullets.map((b, bi) => (
                  <li key={bi} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-[9px] inline-block h-px w-4 shrink-0 bg-[rgb(var(--text))] transition-all duration-300 group-hover:w-6"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

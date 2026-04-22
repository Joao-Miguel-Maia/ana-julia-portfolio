"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "../lib/LanguageProvider";

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section
      id="competencias"
      className="relative border-t border-[rgb(var(--text))] py-24 sm:py-32"
    >
      <div className="container-wide">
        <SectionHeading
          number={t.common.numbering.skills}
          kicker={t.skills.kicker}
          subtitle={t.skills.subtitle}
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
          className="mt-16 grid-frame grid gap-0 sm:grid-cols-2 lg:grid-cols-4"
        >
          {t.skills.groups.map((g, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 18 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group relative border-b border-[rgb(var(--border-soft))] py-8 transition-colors duration-500 hover:bg-[rgb(var(--surface))] sm:[&:nth-child(odd)]:border-r sm:[&:nth-child(odd)]:border-[rgb(var(--border-soft))] sm:[&:nth-child(odd)]:pr-6 sm:[&:nth-child(even)]:pl-6 lg:[&:not(:last-child)]:border-r lg:[&:not(:last-child)]:border-[rgb(var(--border-soft))] lg:[&:not(:last-child)]:pr-6 lg:[&:not(:first-child)]:pl-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="italic-serif text-xl text-[rgb(var(--text-muted))] transition-colors duration-500 group-hover:text-[rgb(var(--text))]">
                  {g.id.toUpperCase()}
                </span>
                <h3 className="display-md text-xl sm:text-2xl">{g.title}</h3>
              </div>
              <ul className="mt-5 space-y-2 text-sm text-[rgb(var(--text))]">
                {g.items.map((it, ii) => (
                  <li key={ii} className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className="inline-block h-px w-4 bg-[rgb(var(--text))] transition-all duration-300 group-hover:w-6"
                    />
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

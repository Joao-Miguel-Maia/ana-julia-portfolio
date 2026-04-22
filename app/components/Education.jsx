"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "../lib/LanguageProvider";

export default function Education() {
  const { t } = useLanguage();

  return (
    <section
      id="formacao"
      className="relative border-t border-[rgb(var(--text))] py-24 sm:py-32"
    >
      <div className="container-wide">
        <SectionHeading
          number={t.common.numbering.education}
          kicker={t.education.kicker}
          subtitle={t.education.subtitle}
        />

        <div className="mt-16 grid-frame">
          {t.education.items.map((it, i) => (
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
              whileHover={{ x: 6 }}
              className="grid gap-6 border-b border-[rgb(var(--border-soft))] py-10 transition-colors duration-300 hover:bg-[rgb(var(--surface))] md:grid-cols-12 md:gap-8"
            >
              <span className="meta md:col-span-2">{it.period}</span>
              <div className="md:col-span-6">
                <h3 className="display-md text-3xl sm:text-4xl">{it.title}</h3>
                <p className="mt-2 meta text-[rgb(var(--text))]">{it.place}</p>
              </div>
              <p className="text-sm leading-relaxed text-[rgb(var(--text-muted))] md:col-span-4">
                {it.description}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
          className="mt-12 grid gap-10 sm:grid-cols-2"
        >
          {t.education.extras.map((e, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.55 }}
              className="border-t border-[rgb(var(--text))] pt-5"
            >
              <span className="meta">{t.education.extrasLabel}</span>
              <h4 className="mt-2 font-display text-lg font-bold uppercase tracking-tight">
                {e.label}
              </h4>
              <p className="mt-1 text-sm text-[rgb(var(--text-muted))]">
                {e.detail}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

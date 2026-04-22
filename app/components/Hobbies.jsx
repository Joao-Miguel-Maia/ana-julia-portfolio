"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "../lib/LanguageProvider";

export default function Hobbies() {
  const { t } = useLanguage();

  return (
    <section
      id="hobbies"
      className="relative border-t border-[rgb(var(--text))] py-24 sm:py-32"
    >
      <div className="container-wide">
        <SectionHeading
          number={t.common.numbering.hobbies}
          kicker={t.hobbies.kicker}
          subtitle={t.hobbies.subtitle}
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
          {t.hobbies.items.map((h, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group border-b border-[rgb(var(--border-soft))] py-8 transition-colors duration-300 hover:bg-[rgb(var(--surface))] sm:[&:nth-child(odd)]:border-r sm:[&:nth-child(odd)]:border-[rgb(var(--border-soft))] sm:[&:nth-child(odd)]:pr-6 sm:[&:nth-child(even)]:pl-6 lg:[&:not(:last-child)]:border-r lg:[&:not(:last-child)]:border-[rgb(var(--border-soft))] lg:[&:not(:last-child)]:pr-6 lg:[&:not(:first-child)]:pl-6"
            >
              <span className="italic-serif text-2xl text-[rgb(var(--text-muted))] transition-colors duration-500 group-hover:text-[rgb(var(--text))]">
                {h.num}
              </span>
              <h3 className="mt-3 display-md text-2xl transition-transform duration-300 group-hover:translate-x-1">
                {h.title}
              </h3>
              {h.description ? (
                <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--text-muted))]">
                  {h.description}
                </p>
              ) : null}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 border-t border-[rgb(var(--text))] pt-10"
        >
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <span className="meta">{t.hobbies.alsoLabel}</span>
              <h4 className="mt-2 display-md text-2xl">
                {t.hobbies.alsoTitle}
              </h4>
            </div>
            <div className="md:col-span-8">
              <p className="text-sm leading-relaxed text-[rgb(var(--text-muted))]">
                {t.hobbies.alsoText}
              </p>
              <motion.ul
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.04 } },
                }}
                className="mt-5 flex flex-wrap gap-2"
              >
                {t.hobbies.commitments.map((tag, ti) => (
                  <motion.li
                    key={ti}
                    variants={{
                      hidden: { opacity: 0, y: 8 },
                      show: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: 0.4 }}
                    className="tag transition-colors duration-300 hover:border-[rgb(var(--text))] hover:text-[rgb(var(--text))]"
                  >
                    {tag}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

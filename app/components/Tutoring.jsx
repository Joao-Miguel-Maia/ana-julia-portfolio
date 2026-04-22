"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "../lib/LanguageProvider";

export default function Tutoring() {
  const { t } = useLanguage();

  return (
    <section
      id="explicacoes"
      className="relative border-t border-[rgb(var(--text))] py-24 sm:py-32"
    >
      <div className="container-wide">
        <SectionHeading
          number={t.common.numbering.tutoring}
          kicker={t.tutoring.kicker}
          title={
            <>
              {t.tutoring.titleStart}{" "}
              <span className="italic-serif normal-case tracking-normal">
                {t.tutoring.titleAccent}
              </span>
            </>
          }
          subtitle={t.tutoring.subtitle}
        />

        <div className="mt-16 grid gap-10 md:grid-cols-12 md:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5"
          >
            <div className="group relative aspect-square w-full border border-[rgb(var(--text))] bg-[rgb(var(--surface))] p-10">
              <motion.svg
                viewBox="0 0 240 240"
                className="h-full w-full text-[rgb(var(--text))]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                aria-hidden
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <motion.circle
                  cx="120"
                  cy="120"
                  r="88"
                  strokeDasharray="3 4"
                  variants={{
                    hidden: { pathLength: 0, opacity: 0 },
                    visible: { pathLength: 1, opacity: 1 },
                  }}
                  transition={{ duration: 1.6, ease: "easeInOut" }}
                />
                <motion.polygon
                  points="120,40 200,180 40,180"
                  variants={{
                    hidden: { pathLength: 0, opacity: 0 },
                    visible: { pathLength: 1, opacity: 1 },
                  }}
                  transition={{ duration: 1.6, delay: 0.3, ease: "easeInOut" }}
                />
                <motion.line
                  x1="40"
                  y1="180"
                  x2="200"
                  y2="180"
                  variants={{
                    hidden: { pathLength: 0, opacity: 0 },
                    visible: { pathLength: 1, opacity: 1 },
                  }}
                  transition={{ duration: 1.2, delay: 0.6, ease: "easeInOut" }}
                />
                <motion.line
                  x1="120"
                  y1="40"
                  x2="120"
                  y2="180"
                  variants={{
                    hidden: { pathLength: 0, opacity: 0 },
                    visible: { pathLength: 1, opacity: 1 },
                  }}
                  transition={{ duration: 1.2, delay: 0.8, ease: "easeInOut" }}
                />
                <motion.line
                  x1="40"
                  y1="180"
                  x2="200"
                  y2="40"
                  strokeDasharray="2 3"
                  variants={{
                    hidden: { pathLength: 0, opacity: 0 },
                    visible: { pathLength: 1, opacity: 1 },
                  }}
                  transition={{ duration: 1.2, delay: 1, ease: "easeInOut" }}
                />
                <motion.circle
                  cx="120"
                  cy="120"
                  r="6"
                  fill="currentColor"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 1.3 }}
                />
                <motion.circle
                  cx="120"
                  cy="40"
                  r="3.5"
                  fill="currentColor"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 1.45 }}
                />
                <motion.circle
                  cx="40"
                  cy="180"
                  r="3.5"
                  fill="currentColor"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 1.6 }}
                />
                <motion.circle
                  cx="200"
                  cy="180"
                  r="3.5"
                  fill="currentColor"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 1.75 }}
                />
              </motion.svg>
              <span className="absolute bottom-4 left-4 meta">
                {t.tutoring.figNote}
              </span>
            </div>
          </motion.div>

          <div className="md:col-span-7">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.1 } },
              }}
              className="grid-frame grid gap-0 sm:grid-cols-3"
            >
              {t.tutoring.bullets.map((b, i) => (
                <motion.div
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    show: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="group border-b border-[rgb(var(--border-soft))] py-6 transition-colors duration-300 hover:bg-[rgb(var(--surface))] sm:border-b-0 sm:border-r sm:border-[rgb(var(--border-soft))] sm:px-5 sm:[&:last-child]:border-r-0"
                >
                  <span className="meta">0{i + 1}</span>
                  <h4 className="mt-2 font-display text-base font-bold uppercase tracking-tight transition-transform duration-300 group-hover:translate-x-1">
                    {b.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--text-muted))]">
                    {b.text}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="mailto:anajulia31melo@gmail.com?subject=Explica%C3%A7%C3%B5es%20de%20Geometria%20Descritiva"
                className="btn-solid"
              >
                <Mail className="h-3.5 w-3.5" />
                {t.tutoring.ctaEmail}
              </a>
              <span className="meta">{t.tutoring.ctaNote}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "../lib/LanguageProvider";

export default function About() {
  const { t } = useLanguage();

  return (
    <section
      id="sobre"
      className="relative border-t border-[rgb(var(--text))] py-24 sm:py-32"
    >
      <div className="container-wide">
        <SectionHeading
          number={t.common.numbering.about}
          kicker={t.about.kicker}
          title={
            <>
              {t.about.titleStart}{" "}
              <span className="italic-serif normal-case tracking-normal">
                {t.about.titleAccent}
              </span>
              {t.about.titleEnd}
            </>
          }
          subtitle={t.about.subtitle}
        />

        <div className="mt-16 grid gap-10 md:grid-cols-12 md:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5"
          >
            <figure className="group relative aspect-[3/4] w-full overflow-hidden border border-[rgb(var(--text))]">
              <Image
                src="/images/ana-julia-2.jpg"
                alt="Ana Júlia Melo"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover transition duration-[1200ms] ease-out group-hover:scale-[1.03]"
              />
              <figcaption className="absolute -bottom-6 left-0 right-0 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[rgb(var(--text-muted))]">
                <span>{t.about.fig2}</span>
                <span>{t.about.fig2Caption}</span>
              </figcaption>
            </figure>
          </motion.div>

          <div className="md:col-span-7">
            <motion.dl
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.06 } },
              }}
              className="grid-frame grid grid-cols-1 sm:grid-cols-2"
            >
              {t.about.facts.map((f, i) => (
                <motion.div
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 14 },
                    show: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="group border-b border-[rgb(var(--border-soft))] py-5 sm:py-6 transition-colors duration-300 hover:bg-[rgb(var(--surface))] [&:nth-child(odd)]:sm:border-r [&:nth-child(odd)]:sm:border-[rgb(var(--border-soft))] [&:nth-child(odd)]:sm:pr-6 [&:nth-child(even)]:sm:pl-6"
                >
                  <dt className="meta">{f.label}</dt>
                  <dd className="mt-2 font-display text-base font-medium uppercase tracking-tight transition-transform duration-300 group-hover:translate-x-1">
                    {f.value}
                  </dd>
                </motion.div>
              ))}
            </motion.dl>
          </div>
        </div>
      </div>
    </section>
  );
}

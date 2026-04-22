"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "../lib/LanguageProvider";

const IMAGES = ["/images/projeto-tunel.jpg", "/images/projeto-construcao.jpg"];

export default function Exhibitions() {
  const { t } = useLanguage();
  const captions = [
    t.exhibitions.figCaptionTunel,
    t.exhibitions.figCaptionConstrucao,
  ];

  return (
    <section
      id="exposicoes"
      className="relative border-t border-[rgb(var(--text))] py-24 sm:py-32"
    >
      <div className="container-wide">
        <SectionHeading
          number={t.common.numbering.exhibitions}
          kicker={t.exhibitions.kicker}
          subtitle={t.exhibitions.subtitle}
        />

        {/* faixa editorial de imagens — sem descrição, só fig/legenda discreta */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.15 } },
          }}
          className="mt-16 grid gap-6 sm:grid-cols-2 sm:gap-8"
        >
          {IMAGES.map((src, i) => (
            <motion.figure
              key={src}
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="group relative"
            >
              <div
                className={`relative aspect-[4/5] w-full overflow-hidden border border-[rgb(var(--text))] ${
                  i === 1 ? "sm:translate-y-16" : ""
                }`}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover transition duration-[1400ms] ease-out group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between meta">
                <span>Fig. {String(i + 3).padStart(2, "0")}</span>
                <span>{captions[i]}</span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>

        {/* itens de exposição — listagem editorial */}
        <div
          className={`grid-frame mt-16 sm:mt-28`}
        >
          {t.exhibitions.items.map((it, i) => (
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
              <div className="md:col-span-1">
                <span className="italic-serif text-4xl text-[rgb(var(--text-muted))]/80">
                  {it.index}
                </span>
              </div>
              <div className="md:col-span-7">
                <h3 className="display-md text-3xl sm:text-4xl">{it.title}</h3>
                <p className="mt-2 meta text-[rgb(var(--text))]">{it.venue}</p>
                <p className="mt-1 meta">{it.year}</p>
              </div>
              <p className="text-sm leading-relaxed text-[rgb(var(--text-muted))] md:col-span-4">
                {it.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

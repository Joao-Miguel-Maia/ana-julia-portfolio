"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "../lib/LanguageProvider";

const EMAIL = "anajulia31melo@gmail.com";
const LINKEDIN =
  "https://www.linkedin.com/in/ana-j%C3%BAlia-melo-a201a9340";

export default function Contact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignora */
    }
  }

  return (
    <section
      id="contacto"
      className="relative border-t border-[rgb(var(--text))] py-24 sm:py-32"
    >
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-10 md:grid-cols-12 md:gap-8"
        >
          <div className="md:col-span-8">
            <div className="flex items-center gap-4">
              <span className="italic-serif text-2xl text-[rgb(var(--text-muted))]">
                {t.contact.number}
              </span>
              <span className="eyebrow">{t.contact.kicker}</span>
            </div>
            <h2 className="display-xl mt-6">
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                {t.contact.titleStart}
              </motion.span>
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span className="italic-serif normal-case tracking-normal">
                  {t.contact.titleAccent}
                </span>
                {t.contact.titleEnd}
              </motion.span>
            </h2>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-[rgb(var(--text-muted))]">
              {t.contact.subtitle}
            </p>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.08 } },
              }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <motion.a
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 },
                }}
                whileHover={{ y: -2 }}
                href={`mailto:${EMAIL}`}
                className="btn-solid"
              >
                <Mail className="h-3.5 w-3.5" />
                {EMAIL}
              </motion.a>
              <motion.button
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 },
                }}
                whileHover={{ y: -2 }}
                type="button"
                onClick={copyEmail}
                className="btn-outline"
                aria-label={t.contact.copyBtn}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    {t.contact.copied}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    {t.contact.copyBtn}
                  </>
                )}
              </motion.button>
              <motion.a
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 },
                }}
                whileHover={{ y: -2 }}
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </motion.a>
            </motion.div>
          </div>

          <aside className="md:col-span-4">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.1 } },
              }}
              className="grid gap-6 border-l border-[rgb(var(--text))] pl-6"
            >
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -10 },
                  show: { opacity: 1, x: 0 },
                }}
                transition={{ duration: 0.5 }}
              >
                <span className="meta">{t.contact.baseLabel}</span>
                <p className="mt-2 text-sm text-[rgb(var(--text))]">
                  {t.contact.baseValue}
                  <br />
                  {t.contact.baseValue2}
                </p>
              </motion.div>
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -10 },
                  show: { opacity: 1, x: 0 },
                }}
                transition={{ duration: 0.5 }}
              >
                <span className="meta">{t.contact.availLabel}</span>
                <p className="mt-2 text-sm text-[rgb(var(--text))]">
                  {t.contact.availValue}
                </p>
              </motion.div>
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -10 },
                  show: { opacity: 1, x: 0 },
                }}
                transition={{ duration: 0.5 }}
              >
                <span className="meta">{t.contact.replyLabel}</span>
                <p className="mt-2 text-sm text-[rgb(var(--text))]">
                  {t.contact.replyValue}
                </p>
              </motion.div>
            </motion.div>
          </aside>
        </motion.div>
      </div>
    </section>
  );
}

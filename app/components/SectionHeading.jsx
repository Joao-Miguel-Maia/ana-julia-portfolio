"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  number,
  kicker,
  title,
  subtitle,
  align = "left",
}) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-4xl ${alignment}`}>
      {kicker ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4"
        >
          {number ? (
            <span className="italic-serif text-2xl text-[rgb(var(--text-muted))]">
              {number}
            </span>
          ) : null}
          <span className="eyebrow">{kicker}</span>
        </motion.div>
      ) : null}
      {title ? (
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="display-lg mt-6"
        >
          {title}
        </motion.h2>
      ) : null}
      {subtitle ? (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className={`${title ? "mt-6" : "mt-4"} max-w-2xl text-base leading-relaxed text-[rgb(var(--text-muted))]`}
        >
          {subtitle}
        </motion.p>
      ) : null}
    </div>
  );
}

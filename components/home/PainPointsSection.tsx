"use client";

import { motion, Variants } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { PAIN_POINTS } from "@/lib/constants";
import { useI18n } from "@/lib/i18n";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function PainPointsSection() {
  const { t, locale } = useI18n();

  return (
    <section className="py-[var(--spacing-section)] relative overflow-hidden">
      {/* Section divider */}
      <div className="section-divider mb-12" />

      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-dim/20 to-transparent pointer-events-none" />

      <div className="section-inner relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-[600px] mx-auto mb-12"
        >
          <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-accent mb-3">
            {t("pain.badge")}
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(26px,3.5vw,42px)] font-extrabold tracking-[-0.02em] leading-[1.1] text-text mb-3">
            {t("pain.title")}
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent mx-auto w-32 mt-4"
          />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {PAIN_POINTS.map((point, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="premium-card relative p-6 group cursor-default"
            >
              {/* Decorative quote mark */}
              <span className="absolute top-4 right-5 font-serif text-5xl text-accent/8 leading-none select-none" aria-hidden="true">
                &ldquo;
              </span>

              <p className="text-[15px] text-text font-medium leading-[1.6] mb-4">
                {locale === "en" ? point.quote.en : point.quote.ro}
              </p>
              <span className="text-[11px] font-bold text-text-muted tracking-[0.08em] uppercase">
                {locale === "en" ? point.source.en : point.source.ro}
              </span>

              <div className="mt-4 pt-4 border-t border-border flex items-center gap-2 text-[13px] text-green font-semibold group-hover:text-green transition-colors">
                <CheckCircle size={15} className="shrink-0" />
                {locale === "en" ? point.solution.en : point.solution.ro}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

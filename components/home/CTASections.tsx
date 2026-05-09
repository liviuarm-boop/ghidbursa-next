"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Send } from "lucide-react";
import { EXTERNAL, AFFILIATE_LINKS } from "@/lib/constants";
import { useI18n } from "@/lib/i18n";

export function TelegramSection() {
  const { t } = useI18n();

  return (
    <section className="py-[var(--spacing-section)]">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="premium-card relative p-[clamp(24px,3vw,40px)] flex flex-col md:flex-row items-start md:items-center gap-6 overflow-hidden"
        >
          {/* Animated background gradient */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-accent-dim/40 to-green-dim/20 pointer-events-none"
            style={{ animation: "gradient-shift 8s ease infinite", backgroundSize: "200% 200%" }}
          />

          <div className="relative shrink-0">
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <Send size={52} className="text-accent" />
            </motion.div>
          </div>
          <div className="relative">
            <h3 className="font-[family-name:var(--font-display)] text-[clamp(17px,2vw,22px)] font-bold text-text mb-2">
              {t("cta.telegram.title")}
            </h3>
            <p className="text-sm text-text-secondary leading-[1.6]">
              {t("cta.telegram.description")}
            </p>
            <a
              href={EXTERNAL.telegram}
              target="_blank"
              rel="noopener"
              className="btn-glow inline-flex items-center gap-2 mt-4 px-5 py-2.5 text-sm font-bold rounded-xl bg-accent text-bg hover:bg-accent/90 transition-all"
            >
              {t("cta.telegram.button")}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function FinalCTASection() {
  const { t } = useI18n();

  return (
    <section className="relative py-28 px-5 text-center overflow-hidden">
      {/* Animated background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,rgba(0,212,255,0.07),transparent)]" />
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5], scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)" }}
        />
      </div>

      {/* Section divider */}
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="relative z-10 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="tag tag-accent mb-5 inline-block">{t("cta.final.badge")}</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,52px)] font-extrabold tracking-[-0.02em] leading-[1.1] text-text mb-4"
        >
          {t("cta.final.title1")}
          <br />
          <span className="gradient-text-animated">{t("cta.final.title2")}</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-base text-text-secondary max-w-[480px] mx-auto mb-10 leading-[1.7]"
        >
          {t("cta.final.description")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex gap-3 justify-center flex-wrap"
        >
          <a
            href={AFFILIATE_LINKS.xtb.href}
            target="_blank"
            rel="nofollow noopener sponsored"
            className="btn-glow inline-flex items-center gap-2 px-8 py-4 text-[15px] font-bold rounded-xl bg-accent text-bg hover:bg-accent/90 transition-all"
          >
            {t("cta.final.button1")}
          </a>
          <Link
            href="/brokeri"
            className="inline-flex items-center gap-2 px-8 py-4 text-[15px] font-bold rounded-xl border border-border text-text hover:border-accent-border hover:bg-white/5 transition-all duration-300"
          >
            {t("cta.final.button2")}
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-[11px] text-text-muted mt-5"
        >
          {t("cta.final.disclaimer")}
        </motion.p>
      </div>
    </section>
  );
}

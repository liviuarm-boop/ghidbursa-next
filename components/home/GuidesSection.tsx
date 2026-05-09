"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GUIDES } from "@/lib/constants";
import { useI18n } from "@/lib/i18n";

const COLOR_MAP: Record<string, string> = {
  accent: "text-accent",
  green: "text-green",
  gold: "text-gold",
};

export function GuidesSection() {
  const { t, locale } = useI18n();

  return (
    <section className="py-[var(--spacing-section)] relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-dim/20 to-transparent pointer-events-none" />

      <div className="section-inner relative">
        <div className="flex items-start justify-between flex-wrap gap-4 mb-10">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[11px] font-bold tracking-[0.12em] uppercase text-green mb-3"
            >
              {t("guides.badge")}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-[family-name:var(--font-display)] text-[clamp(26px,3.5vw,42px)] font-extrabold tracking-[-0.02em] leading-[1.1] text-text"
            >
              {t("guides.title")}
            </motion.h2>
          </div>
          <Link
            href="/ghiduri"
            className="hidden md:inline-flex items-center gap-1 px-5 py-2 text-sm font-bold rounded-xl border border-border text-text hover:border-accent-border hover:bg-white/5 transition-all self-end"
          >
            {t("guides.seeAll")}
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GUIDES.map((guide, i) => (
            <motion.div
              key={guide.href}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link
                href={guide.href}
                className="flex flex-col gap-2.5 bg-bg-card border border-border rounded-2xl p-6 h-full transition-all duration-300 hover:border-accent-glow group"
              >
                <span
                  className={`text-[10px] font-bold tracking-[0.1em] uppercase ${
                    COLOR_MAP[guide.categoryColor] || "text-accent"
                  }`}
                >
                  {locale === "en" ? guide.category.en : guide.category.ro}
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-[17px] font-bold text-text leading-[1.3]">
                  {locale === "en" ? guide.title.en : guide.title.ro}
                </h3>
                <p className="text-[13px] text-text-secondary leading-[1.6] flex-1">
                  {locale === "en" ? guide.description.en : guide.description.ro}
                </p>
                <span className="text-accent text-[13px] font-bold mt-auto flex items-center gap-1 group-hover:gap-2 transition-all">
                  {t("guides.read")} <ArrowRight size={14} />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { BookOpen, Calculator, FileText, TrendingUp, Shield, Wallet } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { GUIDES } from "@/lib/constants";

const GUIDE_ICONS: Record<string, React.ElementType> = {
  "Ce sunt dividendele": Wallet,
  "Fidelis 2026": Shield,
  "Declarația Unică": FileText,
  "Cum alegi acțiuni": TrendingUp,
  "Ce este P/E": Calculator,
  "ETF-uri pentru": BookOpen,
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function GhiduriContent() {
  const { t, locale } = useI18n();
  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
        <Link href="/" className="hover:text-accent transition-colors">{t("common.home")}</Link>
        <span>›</span>
        <span className="text-text-secondary">{t("nav.ghiduri")}</span>
      </div>

      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center border-b border-border pb-10 mb-12"
      >
        <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-green bg-green-dim border border-green-border px-3.5 py-1.5 rounded-full mb-5">
          {t("guides.badge")}
        </span>
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,48px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-text mb-4">
          {t("guides.title")}
        </h1>
        <p className="text-base text-text-secondary max-w-[520px] mx-auto leading-[1.7]">
          {t("guides.subtitle")}
        </p>
      </motion.div>

      {/* Guide Cards Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {GUIDES.map((guide) => {
          const iconKey = Object.keys(GUIDE_ICONS).find(k => guide.title.ro.includes(k));
          const Icon = iconKey ? GUIDE_ICONS[iconKey] : BookOpen;

          return (
            <motion.div key={guide.href} variants={cardVariants}>
              <Link
                href={guide.href}
                className="premium-card relative block p-7 h-full group overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/0 to-transparent group-hover:via-accent/40 transition-all duration-500" />

                {guide.category && (
                  <span className={`absolute top-4 right-4 tag ${
                    guide.categoryColor === "accent" ? "tag-accent" : guide.categoryColor === "green" ? "tag-green" : "tag-gold"
                  }`}>
                    {locale === "en" ? guide.category.en : guide.category.ro}
                  </span>
                )}

                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-accent-dim">
                  <Icon size={22} className="text-accent" />
                </div>

                <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-text mb-2">
                  {locale === "en" ? guide.title.en : guide.title.ro}
                </h2>
                <p className="text-[13px] text-text-secondary leading-[1.6] mb-4">
                  {locale === "en" ? guide.description.en : guide.description.ro}
                </p>

                <span className="inline-flex items-center gap-1 text-[13px] font-bold text-accent mt-2 group-hover:translate-x-1.5 transition-transform duration-300">
                  {t("guides.read")} <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                </span>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Newsletter CTA */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16 bg-gradient-to-r from-accent-dim/30 to-green-dim/20 border border-accent-border/40 rounded-2xl p-8 text-center"
      >
        <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-text mb-2">
          {t("guides.newsletterTitle")}
        </h3>
        <p className="text-sm text-text-secondary mb-5">
          {t("guides.newsletterDesc")}
        </p>
        <Link href="/newsletter" className="btn-glow inline-flex items-center px-6 py-3 text-sm font-bold bg-accent text-bg rounded-xl hover:bg-accent/90 transition-all">
          {t("common.seeAll")} →
        </Link>
      </motion.div>
    </div>
  );
}

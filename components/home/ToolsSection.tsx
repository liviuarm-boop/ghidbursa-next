"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import {
  BarChart3,
  Target,
  Calculator,
  Calendar,
  TrendingUp,
  BookOpen,
} from "lucide-react";
import { TOOLS } from "@/lib/constants";
import { useI18n } from "@/lib/i18n";

const ICON_MAP: Record<string, React.ElementType> = {
  "bar-chart-3": BarChart3,
  target: Target,
  calculator: Calculator,
  calendar: Calendar,
  "trending-up": TrendingUp,
  "book-open": BookOpen,
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function ToolsSection() {
  const { t, locale } = useI18n();

  return (
    <section className="py-[var(--spacing-section)] relative overflow-hidden">
      <div className="section-inner">
        <div className="flex items-start justify-between flex-wrap gap-5 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-accent mb-3">
              {t("tools.badge")}
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(26px,3.5vw,42px)] font-extrabold tracking-[-0.02em] leading-[1.1] text-text">
              {t("tools.title1")} <span className="gradient-text">{t("tools.title2")}</span>
            </h2>
            <p className="text-base text-text-secondary leading-[1.7] max-w-[560px] mt-4">
              {t("tools.subtitle")}
            </p>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-px bg-gradient-to-r from-accent/40 to-transparent w-32 mt-4 origin-left"
            />
          </motion.div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {TOOLS.map((tool) => {
            const Icon = ICON_MAP[tool.icon] || BarChart3;
            return (
              <motion.div
                key={tool.href}
                variants={cardVariants}
              >
                <Link
                  href={tool.href}
                  className="premium-card relative block p-7 h-full group overflow-hidden"
                >
                  {/* Top shimmer on hover */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/0 to-transparent group-hover:via-accent/40 transition-all duration-500" />

                  {tool.badge && (
                    <span
                      className={`absolute top-4 right-4 tag ${
                        tool.badge.variant === "accent"
                          ? "tag-accent"
                          : tool.badge.variant === "green"
                          ? "tag-green"
                          : "tag-gold"
                      }`}
                    >
                      {locale === "en" ? tool.badge.label.en : tool.badge.label.ro}
                    </span>
                  )}

                  {/* Icon with glow */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 relative"
                    style={{ background: tool.iconBg }}
                  >
                    <Icon size={22} className="text-accent relative z-10" />
                    <div
                      className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: tool.iconBg,
                        boxShadow: "0 0 30px rgba(0,212,255,0.3)",
                      }}
                    />
                  </div>

                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-text mb-1">
                    {locale === "en" ? tool.name.en : tool.name.ro}
                  </h3>
                  <p className="text-[13px] text-text-secondary leading-[1.6] flex-1 mb-5">
                    {locale === "en" ? tool.description.en : tool.description.ro}
                  </p>
                  <span className="text-[13px] font-bold text-accent mt-auto group-hover:translate-x-1.5 transition-transform duration-300 inline-flex items-center gap-1">
                    {locale === "en" ? tool.cta.en : tool.cta.ro}
                    <span className="group-hover:translate-x-0.5 transition-transform duration-300">→</span>
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

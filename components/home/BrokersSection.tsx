"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { BrokerLogo } from "@/components/ui/BrokerLogo";
import { BROKERS, AFFILIATE_LINKS } from "@/lib/constants";
import { useI18n } from "@/lib/i18n";

const TAG_CLASSES: Record<string, string> = {
  accent: "tag-accent",
  green: "tag-green",
  gold: "tag-gold",
  red: "tag-red",
  purple: "tag-purple",
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export function BrokersSection() {
  const { t, locale } = useI18n();
  // Only show brokers with active affiliate links
  const topBrokers = BROKERS.filter((b) => AFFILIATE_LINKS[b.key].hasCTA);

  return (
    <section className="py-[var(--spacing-section)] relative overflow-hidden">
      {/* Section divider */}
      <div className="section-divider mb-12" />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-dim/20 to-transparent pointer-events-none" />

      <div className="section-inner relative">
        <div className="flex items-start justify-between flex-wrap gap-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-accent mb-3">
              {t("brokers.badge")}
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(26px,3.5vw,42px)] font-extrabold tracking-[-0.02em] leading-[1.1] text-text">
              {t("brokers.title1")} <span className="gradient-text">{t("brokers.title2")}</span>
            </h2>
            <p className="text-base text-text-secondary leading-[1.7] max-w-[560px] mt-4">
              {t("brokers.subtitle")}
            </p>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-px bg-gradient-to-r from-accent/40 to-transparent w-32 mt-4 origin-left"
            />
          </motion.div>
          <Link
            href="/brokeri"
            className="hidden md:inline-flex items-center gap-1 px-5 py-2 text-sm font-bold rounded-xl border border-border text-text hover:border-accent-border hover:bg-white/5 transition-all self-end"
          >
            {t("brokers.fullCompare")} →
          </Link>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl"
        >
          {topBrokers.map((broker) => {
            const aff = AFFILIATE_LINKS[broker.key];

            return (
              <motion.div
                key={broker.key}
                variants={cardVariants}
                className={`premium-card relative p-7 flex flex-col gap-4 ${
                  broker.featured
                    ? "bg-gradient-to-br from-accent-dim/30 to-bg-card"
                    : ""
                }`}
              >
                {/* Featured gradient top line */}
                {broker.featured && (
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent to-green rounded-t-[inherit]" />
                )}

                {broker.featured && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="absolute top-4 right-4 bg-gold text-bg text-[9px] font-extrabold px-2.5 py-1 rounded tracking-[0.06em] uppercase"
                  >
                    {locale === "en" ? "#1 Recommended" : "#1 Recomandat"}
                  </motion.span>
                )}

                <div>
                  <div className="text-[10px] font-bold tracking-[0.1em] uppercase text-text-muted mb-1">
                    {locale === "en" ? broker.rankLabel.en : broker.rankLabel.ro}
                  </div>
                  <div className="flex items-center gap-3">
                    <BrokerLogo
                      src={broker.logoUrl}
                      alt={broker.name}
                      size={40}
                    />
                    <h3 className="font-[family-name:var(--font-display)] text-[22px] font-bold text-text">
                      {broker.name}
                    </h3>
                  </div>
                </div>

                <div className="text-[13px] font-bold text-green">
                  {locale === "en" ? broker.highlight.en : broker.highlight.ro}
                </div>
                <p className="text-[13px] text-text-secondary leading-[1.6] flex-1">
                  {locale === "en" ? broker.description.en : broker.description.ro}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {broker.tags.map((tag) => (
                    <span
                      key={tag.label.ro}
                      className={`tag ${TAG_CLASSES[tag.variant] || "tag-accent"}`}
                    >
                      {locale === "en" ? tag.label.en : tag.label.ro}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2 flex-wrap">
                  {aff.hasCTA && "href" in aff ? (
                    <a
                      href={(aff as { href: string }).href}
                      target="_blank"
                      rel="nofollow noopener sponsored"
                      className="btn-glow flex-1 min-w-[120px] inline-flex items-center justify-center px-4 py-2.5 text-[13px] font-bold rounded-xl bg-accent text-bg hover:bg-accent/90 transition-all"
                    >
                      {t("brokers.seePlatform")}
                    </a>
                  ) : null}
                  <Link
                    href={broker.reviewUrl}
                    className={`${aff.hasCTA ? "flex-1" : "w-full"} min-w-[120px] inline-flex items-center justify-center px-4 py-2.5 text-[13px] font-bold rounded-xl border border-border text-text hover:border-accent-border hover:bg-white/5 transition-all`}
                  >
                    {aff.hasCTA ? t("brokers.readReview") : t("brokers.readReviewAlt")}
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="text-center mt-8">
          <Link
            href="/brokeri"
            className="btn-glow inline-flex items-center gap-2 px-6 py-2.5 text-sm font-bold rounded-xl border border-border text-text hover:border-accent-border transition-all"
          >
            {t("brokers.compareAll")}
          </Link>
          <p className="text-[11px] text-text-muted mt-3">
            {t("brokers.affiliateNote")}
          </p>
        </div>
      </div>
    </section>
  );
}

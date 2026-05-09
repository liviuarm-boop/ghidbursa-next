"use client";

import { useState, Fragment } from "react";
import { useI18n } from "@/lib/i18n";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import Link from "next/link";
import { BrokerLogo } from "@/components/ui/BrokerLogo";
import { BROKERS, AFFILIATE_LINKS } from "@/lib/constants";
import {
  BROKER_DETAILS,
  FILTER_TAGS,
  COMPARISON_TABLE,
  BROKER_SCORES,
  USE_CASES,
} from "@/lib/broker-data";
import type { BrokerKey } from "@/lib/constants";

// ── Color Maps ──
const STAT_COLOR: Record<string, string> = {
  green: "text-green",
  amber: "text-gold",
  red: "text-[var(--color-red)]",
  text: "text-text",
};

const CELL_CLASSES: Record<string, string> = {
  best: "bg-green-dim text-green font-bold rounded px-1.5 py-0.5 text-xs",
  check: "text-green text-sm",
  cross: "text-text-muted/40 text-sm",
  partial: "text-gold text-sm",
  text: "text-text text-sm",
  worst: "text-text-muted/50 text-sm",
};

const TAG_CLASSES: Record<string, string> = {
  accent: "tag-accent",
  green: "tag-green",
  gold: "tag-gold",
  red: "tag-red",
  purple: "tag-purple",
};

// ── Table column order (only active affiliate brokers) ──
const TABLE_COLUMNS: BrokerKey[] = ["xtb", "plus500"];
const COLUMN_LABELS: Record<BrokerKey, string> = {
  xtb: "XTB",
  trading212: "T212",
  etoro: "eToro",
  plus500: "Plus500",
  ibkr: "IB",
};
const COLUMN_COLORS: Record<BrokerKey, string> = {
  xtb: "text-accent border-b-accent",
  trading212: "text-[#7B61FF] border-b-[#7B61FF]",
  etoro: "text-[#6C8EFF] border-b-[#6C8EFF]",
  plus500: "text-gold border-b-gold",
  ibkr: "text-text-secondary border-b-text-secondary",
};

export function BrokersPageContent() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredBrokerKeys = BROKER_DETAILS.filter((d) => {
    if (activeFilter === "all") return true;
    return d.filterTags.includes(activeFilter);
  }).map((d) => d.key);

  const { t } = useI18n();

  return (
    <div className="relative min-h-screen">
      {/* Page container */}
      <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20">
        {/* ── Breadcrumb ── */}
        <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
          <Link href="/" className="hover:text-accent transition-colors">
            {t("common.home")}
          </Link>
          <span>›</span>
          <span className="text-text-secondary">{t("nav.brokeri")}</span>
        </div>

        {/* ── Hero ── */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          className="text-center border-b border-border pb-10 mb-10"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-accent bg-accent-dim border border-accent-border px-3.5 py-1.5 rounded-full mb-5">
            {t("common.updated") || "Actualizat 2026"}
          </span>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(24px,3.5vw,40px)] font-extrabold leading-[1.18] tracking-[-0.01em] text-text mb-4">
            {t("brokers.title1")} {t("brokers.title2")}
            <br />
            <span className="gradient-text">Ales cu cap, nu cu noroc.</span>
          </h1>
          <p className="text-base text-text-secondary max-w-[560px] mx-auto leading-[1.7] mb-6">
            {t("brokers.subtitle")}
          </p>
          <div className="flex items-center justify-center gap-6 text-sm text-text-muted">
            <span>{t("brokers.count")}</span>
            <span>·</span>
            <span>{t("brokers.criteria")}</span>
            <span>·</span>
            <span>{t("brokers.focus")}</span>
          </div>
        </motion.div>

        {/* ── Filter Tabs ── */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ delay: 0.1 }}
          className="flex gap-2 flex-wrap mb-10"
        >
          {FILTER_TAGS.map((tag) => (
            <button
              key={tag.id}
              onClick={() => setActiveFilter(tag.id)}
              className={`px-4 py-2 text-sm font-medium rounded-lg border transition-all cursor-pointer ${
                activeFilter === tag.id
                  ? "bg-accent-dim border-accent text-accent"
                  : "bg-bg-card border-border text-text-muted hover:border-accent-border hover:text-text"
              }`}
            >
              {tag.label}
            </button>
          ))}
        </motion.div>

        {/* ── Broker Cards ── */}
        <div className="flex flex-col gap-4 mb-16">
          <AnimatePresence mode="popLayout">
            {BROKERS.filter((b) => AFFILIATE_LINKS[b.key].hasCTA).filter((b) => filteredBrokerKeys.includes(b.key)).map((broker, i) => {
              const aff = AFFILIATE_LINKS[broker.key];
              const detail = BROKER_DETAILS.find((d) => d.key === broker.key)!;

              return (
                <motion.div
                  key={broker.key}
                  layout
                  variants={fadeUp}
                  initial="initial"
                  animate="animate"
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ delay: i * 0.06 }}
                  className={`bg-bg-card border rounded-2xl p-4 md:p-6 grid grid-cols-1 md:grid-cols-[200px_1fr_auto] gap-3 md:gap-6 items-center transition-all duration-200 hover:border-accent-border/50 ${
                    broker.featured
                      ? "border-accent-border/60 bg-gradient-to-br from-accent-dim/20 to-bg-card"
                      : "border-border"
                  }`}
                >
                  {/* Left: Name & Info */}
                  <div>
                    <div className="text-[10px] font-bold tracking-[0.1em] uppercase text-text-muted mb-2">
                      {broker.rankLabel.ro}
                    </div>
                    <BrokerLogo src={broker.logoUrl} alt={broker.name} size={36} className="mb-2" />
                    <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-text mb-1">
                      {broker.name}
                    </h2>
                    <p className="text-[13px] text-text-secondary leading-[1.4] mb-3">
                      {broker.description.ro.slice(0, 80)}...
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {broker.tags.map((tag) => (
                        <span
                          key={tag.label.ro}
                          className={`tag ${TAG_CLASSES[tag.variant] || "tag-accent"}`}
                        >
                          {tag.label.ro}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Middle: Stats Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Object.entries(detail.stats).map(([key, stat]) => (
                      <div key={key}>
                        <div className="text-[11px] text-text-muted font-medium mb-1 tracking-[0.03em]">
                          {key === "comisionBVB"
                            ? "Comision BVB"
                            : key === "depozitMinim"
                            ? "Depozit minim"
                            : key === "accesBVB"
                            ? "Acces BVB"
                            : "Reglementat"}
                        </div>
                        <div className={`text-sm font-semibold ${STAT_COLOR[stat.color]}`}>
                          {stat.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Right: Score & CTAs */}
                  <div className="flex flex-col items-center md:items-end gap-3 min-w-[160px]">
                    <div className="text-center">
                      <div
                        className="font-[family-name:var(--font-display)] text-[40px] font-bold leading-none bg-clip-text text-transparent"
                        style={{
                          backgroundImage:
                            broker.key === "xtb"
                              ? "linear-gradient(135deg, var(--color-accent), var(--color-green))"
                              : broker.key === "trading212"
                              ? "linear-gradient(135deg, var(--color-green), var(--color-accent))"
                              : broker.key === "etoro"
                              ? "linear-gradient(135deg, #00D4FF, #FFB800)"
                              : broker.key === "plus500"
                              ? "linear-gradient(135deg, var(--color-accent), var(--color-green))"
                              : "linear-gradient(135deg, var(--color-gold-strong), var(--color-green))",
                        }}
                      >
                        {detail.score.total}
                      </div>
                      <div className="text-[11px] text-text-muted mt-0.5">Scor GhidBursa</div>
                    </div>

                    {/* Mini bars */}
                    <div className="flex flex-col gap-1.5 w-full max-w-[160px]">
                      {detail.score.bars.map((bar) => (
                        <div key={bar.label} className="flex items-center gap-2">
                          <span className="text-[10px] text-text-muted w-[70px] text-right shrink-0">
                            {bar.label}
                          </span>
                          <div className="flex-1 h-1 bg-border rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-accent to-green"
                              style={{ width: `${bar.width}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* CTAs */}
                    <Link
                      href={broker.reviewUrl}
                      className="w-full text-center text-xs font-bold text-gold border border-gold-border px-4 py-2 rounded-lg hover:bg-gold-dim transition-colors"
                    >
                      {t("brokers.readReview")}
                    </Link>
                    {aff.hasCTA && "href" in aff ? (
                      <a
                        href={(aff as { href: string }).href}
                        target="_blank"
                        rel="nofollow noopener sponsored"
                        className="w-full text-center text-[13px] font-bold bg-gold text-bg px-4 py-2.5 rounded-lg hover:bg-gold-strong/90 transition-colors"
                      >
                        {t("brokers.seePlatform")} →
                      </a>
                    ) : null}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* ── Use Case Section ── */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-gold mb-3">
            {t("common.quickGuide")}
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(22px,2.5vw,32px)] font-extrabold tracking-[-0.01em] text-text mb-2">
            {t("brokers.useCaseTitle")}
          </h2>
          <p className="text-sm text-text-muted mb-8">
            {t("brokers.useCaseSubtitle")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {USE_CASES.map((uc, i) => (
              <motion.div
                key={uc.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="bg-bg-card border border-border rounded-2xl p-6 hover:border-accent-border/40 transition-colors"
              >
                <h3 className="font-[family-name:var(--font-display)] text-[15px] font-bold text-text mb-2">
                  {uc.title}
                </h3>
                <div
                  className="text-lg font-bold font-[family-name:var(--font-display)] mb-2"
                  style={{ color: uc.brokerColor }}
                >
                  {uc.brokerLabel}
                </div>
                <p className="text-[13px] text-text-secondary leading-[1.6]">{uc.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Full Comparison Table ── */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-gold mb-3">
            {t("common.detailedCompare")}
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(22px,2.5vw,32px)] font-extrabold tracking-[-0.01em] text-text mb-2">
            {t("brokers.tableTitle")}
          </h2>
          <p className="text-sm text-text-muted mb-6">
            {t("brokers.tableSubtitle")}
          </p>

          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full border-collapse min-w-[800px]">
              <thead>
                <tr>
                  <th className="p-3.5 text-left text-xs font-bold text-text-muted border-b-2 border-border w-[180px]">
                    {t("common.criterion")}
                  </th>
                  {TABLE_COLUMNS.map((col) => (
                    <th
                      key={col}
                      className={`p-3 text-center text-[13px] font-bold font-[family-name:var(--font-display)] border-b-2 ${COLUMN_COLORS[col]}`}
                    >
                      {COLUMN_LABELS[col]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_TABLE.map((section) => (
                  <Fragment key={`section-${section.title}`}>
                    <tr>
                      <td
                        colSpan={3}
                        className="bg-black/20 text-[10px] font-bold tracking-[0.1em] uppercase text-text-muted p-2.5 px-3.5"
                      >
                        {section.title}
                      </td>
                    </tr>
                    {section.rows.map((row) => (
                      <tr key={row.label} className="hover:bg-white/[0.015] transition-colors">
                        <td className="p-3 text-left text-xs font-semibold text-text-muted tracking-[0.02em] border-b border-border">
                          {row.label}
                        </td>
                        {TABLE_COLUMNS.map((col) => {
                          const cell = row.values[col];
                          return (
                            <td
                              key={col}
                              className={`p-3.5 text-center border-b border-border ${CELL_CLASSES[cell.type]}`}
                            >
                              {cell.type === "best" ? (
                                <span className="bg-green-dim text-green font-bold rounded px-1.5 py-0.5 text-xs">
                                  {cell.text}
                                </span>
                              ) : (
                                cell.text
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </Fragment>
                ))}
                {/* Score row */}
                <tr>
                  <td className="p-3.5 text-left text-xs font-bold text-text">
                    {t("common.totalScore")}
                  </td>
                  {TABLE_COLUMNS.map((col) => (
                    <td key={col} className="p-3.5 text-center">
                      <strong
                        className="text-base font-extrabold"
                        style={{ color: BROKER_SCORES[col].color }}
                      >
                        {BROKER_SCORES[col].total}
                      </strong>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* ── Disclaimer ── */}
        <div className="bg-gold/5 border border-gold/15 rounded-xl p-5 text-sm text-text-muted leading-[1.6] mb-10">
          <strong className="text-text-secondary">{t("common.disclaimer")}:</strong> *0% comision la XTB se aplică pentru volume sub €100.000/lună.
          Peste această sumă se aplică 0.5%. Taxa de inactivitate de €10/lună se aplică după 12 luni
          fără tranzacții. Comisioanele pot varia — verificați întotdeauna la sursă înainte de a
          deschide un cont. GhidBursa.ro poate primi comisioane de afiliere de la brokerii prezentați,
          fără costuri suplimentare pentru tine. Conținutul are scop exclusiv educativ și nu constituie
          consultanță financiară.
        </div>

        {/* ── Newsletter CTA ── */}
        <div className="bg-gradient-to-r from-accent-dim/30 to-green-dim/20 border border-accent-border/40 rounded-2xl p-8 flex items-center justify-between gap-6 flex-wrap mb-10">
          <div>
            <p className="text-[10px] font-bold tracking-[0.1em] uppercase text-green mb-2">
              {t("nl.badge")}
            </p>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-text mb-2">
              {t("brokers.newsletterTitle")}
            </h3>
            <p className="text-[13px] text-text-secondary leading-[1.6]">
              {t("brokers.newsletterDesc")}
            </p>
          </div>
          <Link
            href="/newsletter"
            className="shrink-0 px-6 py-3 text-sm font-bold bg-accent text-bg rounded-xl hover:bg-accent/90 transition-colors"
          >
            {t("common.seeAll")} →
          </Link>
        </div>

        {/* ── Compliance Sections ── */}
        <div className="space-y-3 text-[10px] text-text-muted/50 leading-[1.6] max-w-[800px] mx-auto text-center">
          <div>
            {t("brokers.affiliateDisclosure")}
          </div>
          <div>
            {t("brokers.cfdDisclosure")}
          </div>
        </div>
      </div>
    </div>
  );
}

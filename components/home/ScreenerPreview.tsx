"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { TOP_STOCKS } from "@/lib/constants";
import { useI18n } from "@/lib/i18n";

export function ScreenerPreview() {
  const { t } = useI18n();

  return (
    <section className="py-[var(--spacing-section)]">
      <div className="section-inner">
        <div className="flex items-start justify-between flex-wrap gap-4 mb-12">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[11px] font-bold tracking-[0.12em] uppercase text-green mb-3"
            >
              {t("miniScreener.badge")}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-[family-name:var(--font-display)] text-[clamp(26px,3.5vw,42px)] font-extrabold tracking-[-0.02em] leading-[1.1] text-text"
            >
              {t("miniScreener.title1")}
              <br />
              {t("miniScreener.title2")}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-base text-text-secondary leading-[1.7] max-w-[560px] mt-4"
            >
              {t("miniScreener.subtitle")}
            </motion.p>
          </div>
          <Link
            href="/screener"
            className="hidden md:inline-flex items-center gap-1 px-5 py-2 text-sm font-bold rounded-xl border border-border text-text hover:border-accent-border hover:bg-white/5 transition-all self-end"
          >
            {t("miniScreener.fullBtn")}
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-bg-card border border-border rounded-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <span className="font-[family-name:var(--font-display)] text-sm font-bold text-text">
              {t("miniScreener.header")}
            </span>
            <span className="tag tag-green text-[9px]">● Live</span>
          </div>

          {/* Rows */}
          {TOP_STOCKS.map((stock) => (
            <Link
              key={stock.ticker}
              href={stock.href}
              className="grid items-center gap-3 px-5 py-3 border-b border-border last:border-b-0 hover:bg-accent-dim/30 transition-colors text-[13px]"
              style={{
                gridTemplateColumns: "28px auto 1fr auto auto",
              }}
            >
              <Image
                src={stock.logoUrl}
                alt={stock.ticker}
                width={28}
                height={28}
                className="rounded-md object-contain bg-white/5"
              />
              <span className="font-[family-name:var(--font-display)] font-extrabold text-sm text-accent min-w-[48px]">
                {stock.ticker}
              </span>
              <span className="text-xs text-text-secondary truncate">
                {stock.name} · {stock.sector}
              </span>
              <span className="text-green font-bold text-[13px] text-right">
                {stock.divYield} div
              </span>
              <span className="text-text-secondary text-xs text-right">
                {stock.pe} P/E
              </span>
            </Link>
          ))}

          {/* Footer CTA */}
          <div className="px-5 py-3.5 text-center border-t border-border">
            <Link
              href="/screener"
              className="inline-flex items-center justify-center px-5 py-2 text-[13px] font-bold rounded-xl border border-border text-text hover:border-accent-border hover:bg-white/5 transition-all"
            >
              {t("miniScreener.footerBtn")}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

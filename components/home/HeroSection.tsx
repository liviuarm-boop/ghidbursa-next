"use client";

import { motion, useTransform, useScroll, Variants } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { BrokerLogo } from "@/components/ui/BrokerLogo";
import { BROKERS, AFFILIATE_LINKS } from "@/lib/constants";
import { useI18n } from "@/lib/i18n";

// Stagger children animation
const stagger: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 20 },
  visible: {
    opacity: 1, scale: 1, y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 },
  },
};

export function HeroSection() {
  const { locale } = useI18n();
  const topBrokers = BROKERS.filter((b) => AFFILIATE_LINKS[b.key].hasCTA);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-[calc(var(--nav-h)+48px)] pb-20 px-4 md:px-8"
      style={{ position: "relative" }}
    >
      {/* ── Animated Background with Parallax ── */}
      <motion.div
        className="absolute inset-0 overflow-hidden z-0"
        aria-hidden="true"
        style={{ y: bgY }}
      >
        {/* Grid overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
          }}
        />
        {/* Blob 1 */}
        <div
          className="absolute w-[800px] h-[800px] rounded-full -top-[200px] -right-[100px]"
          style={{
            background: "radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)",
            animation: "blob-1 12s ease-in-out infinite alternate",
          }}
        />
        {/* Blob 2 */}
        <div
          className="absolute w-[600px] h-[600px] rounded-full -bottom-[100px] -left-[100px]"
          style={{
            background: "radial-gradient(circle, rgba(0,255,148,0.06) 0%, transparent 70%)",
            animation: "blob-2 15s ease-in-out infinite alternate",
          }}
        />
        {/* Blob 3 — golden center glow */}
        <div
          className="absolute w-[400px] h-[400px] rounded-full top-[40%] left-[35%]"
          style={{
            background: "radial-gradient(circle, rgba(255,184,0,0.04) 0%, transparent 70%)",
            animation: "blob-3 18s ease-in-out infinite alternate",
          }}
        />
        {/* Radial vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,var(--color-bg)_80%)]" />
      </motion.div>

      {/* ── Content ── */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-[1280px] mx-auto w-full grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 lg:gap-16 items-center"
      >
        {/* Left: Headline */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={fadeUp }
            className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-green bg-green-dim border border-green-border px-3.5 py-1.5 rounded-full mb-6 w-fit"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green" style={{ animation: "pulse-dot 1.5s ease-in-out infinite" }} />
            {locale === "en" ? "Objective analysis · Up-to-date data · Romania" : "Analize obiective · Date la zi · România"}
          </motion.div>

          <motion.h1
            variants={fadeUp }
            className="font-[family-name:var(--font-display)] text-[clamp(36px,5.5vw,68px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-text mb-5"
          >
            {locale === "en" ? "The data that was missing" : "Datele care lipseau"}
            <br />
            <span className="gradient-text-animated">{locale === "en" ? "for Romanian investors." : "investitorului român."}</span>
          </motion.h1>

          <motion.p
            variants={fadeUp }
            className="text-[clamp(15px,1.8vw,18px)] text-text-secondary leading-[1.7] max-w-[500px] mb-9"
          >
            {locale === "en"
              ? "Right broker, live prices, clear tax guides. Everything you need to invest on BVB without losing money from ignorance."
              : "Broker potrivit, prețuri live, ghiduri fiscale clare. Tot ce îți trebuie ca să investești la BVB fără să pierzi bani din ignoranță."}
          </motion.p>

          <motion.div
            variants={fadeUp }
            className="flex gap-3 flex-wrap mb-12"
          >
            <Link
              href="/brokeri"
              className="btn-glow inline-flex items-center gap-2 px-7 py-3.5 text-[15px] font-bold rounded-xl bg-accent text-bg hover:bg-accent/90 transition-all duration-200"
              id="hero-cta-primary"
            >
              {locale === "en" ? "Analyze brokers →" : "Analizează brokerii →"}
            </Link>
            <Link
              href="/screener"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-[15px] font-bold rounded-xl border border-border text-text hover:border-accent-border hover:bg-white/5 transition-all duration-300"
              id="hero-cta-secondary"
            >
              {locale === "en" ? "BVB stocks live" : "Acțiuni BVB live"}
            </Link>
          </motion.div>

          {/* Proof stats — animated counters */}
          <motion.div
            variants={fadeUp }
            className="flex items-center gap-4 flex-wrap"
          >
            {[
              { num: "2", label: locale === "en" ? "partner brokers" : "brokeri parteneri" },
              { num: "20+", label: locale === "en" ? "BVB Companies" : "Companii BVB" },
              { num: "0%", label: locale === "en" ? "XTB commission" : "comision XTB pe BVB" },
              { num: "100%", label: locale === "en" ? "Free access" : "Acces liber" },
            ].map((stat, i) => (
              <div key={stat.label} className="flex items-center gap-4">
                {i > 0 && <div className="w-px h-8 bg-border" />}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                  className="flex flex-col"
                >
                  <span className="font-[family-name:var(--font-display)] text-[22px] font-extrabold text-text leading-none">
                    {stat.num}
                  </span>
                  <span className="text-[11px] text-text-secondary mt-0.5">
                    {stat.label}
                  </span>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Broker Mini Card — with premium card effect */}
        <motion.div
          variants={scaleIn }
          initial="hidden"
          animate="visible"
          className="premium-card relative p-6 hidden lg:block"
        >
          <div className="flex items-center justify-between mb-5">
            <span className="font-[family-name:var(--font-display)] text-[13px] font-bold text-text-secondary tracking-[0.06em] uppercase">
              {locale === "en" ? "Top BVB Brokers 2026" : "Top brokeri BVB 2026"}
            </span>
            <span className="flex items-center gap-1.5 text-[10px] text-green font-bold tracking-[0.06em] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-green" style={{ animation: "pulse-dot 1.5s ease-in-out infinite" }} />
              {locale === "en" ? "Updated" : "Actualizat"}
            </span>
          </div>

          {topBrokers.map((broker, i) => {
            const aff = AFFILIATE_LINKS[broker.key];
            const hasLink = aff.hasCTA && "href" in aff;

            return (
              <motion.div
                key={broker.key}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.12, duration: 0.5 }}
                className={`flex items-center justify-between py-3.5 gap-3 ${
                  i < topBrokers.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <BrokerLogo
                    src={broker.logoUrl}
                    alt={broker.name}
                    size={36}
                  />
                  <div>
                    <div className="font-[family-name:var(--font-display)] text-sm font-bold text-text">
                      {broker.name}
                    </div>
                    <div className="text-[11px] text-text-secondary mt-0.5">
                      {locale === "en" ? broker.feature.en : broker.feature.ro}
                    </div>
                  </div>
                </div>
                {hasLink ? (
                  <a
                    href={(aff as { href: string }).href}
                    target="_blank"
                    rel="nofollow noopener sponsored"
                    className="text-xs font-bold text-accent border border-accent-border px-3 py-1.5 rounded-md hover:bg-accent-dim transition-colors shrink-0"
                  >
                    {locale === "en" ? "Platform →" : "Platforma →"}
                  </a>
                ) : (
                  <Link
                    href={broker.reviewUrl}
                    className="text-xs font-bold text-text-secondary border border-border px-3 py-1.5 rounded-md hover:bg-white/5 transition-colors shrink-0"
                  >
                    Review →
                  </Link>
                )}
              </motion.div>
            );
          })}

          <Link
            href="/brokeri"
            className="flex items-center justify-center w-full mt-3 py-2.5 text-sm font-bold rounded-xl border border-border text-text hover:border-accent-border hover:bg-white/5 transition-all"
          >
            {locale === "en" ? "Compare all brokers →" : "Comparativ complet brokeri →"}
          </Link>
          <p className="text-[10px] text-text-muted text-center mt-3">
            {locale === "en" ? "Affiliate links · Investing involves risks" : "Link-uri afiliate · Investițiile implică riscuri"}
          </p>
        </motion.div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-[10px] tracking-[0.15em] uppercase text-text-muted">{locale === "en" ? "Discover" : "Descoperă"}</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 border-2 border-text-muted/30 rounded-full flex justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 bg-accent rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}

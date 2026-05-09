"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { EXTERNAL } from "@/lib/constants";
import { useI18n } from "@/lib/i18n";

interface FearGreedData {
  score: number;
  label_ro: string;
  updated_ro: string;
  indicators?: {
    momentum?: { score: number };
    volatility?: { score: number };
    breadth?: { score: number };
  };
}

function getColor(score: number | null): string {
  if (score === null) return "#8A9BB0";
  if (score <= 20) return "#E24B4A";
  if (score <= 40) return "#EF9F27";
  if (score <= 60) return "#BA7517";
  if (score <= 80) return "#97C459";
  return "#1D9E75";
}

/** Mini SVG speedometer gauge */
function MiniGauge({ score }: { score: number | null }) {
  const cx = 80, cy = 80, r = 62;
  const startAngle = 135;
  const endAngle = 405;
  const totalArc = endAngle - startAngle; // 270°

  const pct = score !== null ? Math.max(0, Math.min(100, score)) / 100 : 0;
  const needleAngle = startAngle + pct * totalArc;

  // Arc path helper — round to avoid SSR/CSR hydration float mismatch
  const arc = (start: number, end: number) => {
    const s = (start * Math.PI) / 180;
    const e = (end * Math.PI) / 180;
    const r4 = (n: number) => Math.round(n * 10000) / 10000;
    const x1 = r4(cx + r * Math.cos(s));
    const y1 = r4(cy + r * Math.sin(s));
    const x2 = r4(cx + r * Math.cos(e));
    const y2 = r4(cy + r * Math.sin(e));
    const large = end - start > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
  };

  // Colored arc segments
  const segments = [
    { from: 0, to: 0.2, color: "#E24B4A" },
    { from: 0.2, to: 0.4, color: "#EF9F27" },
    { from: 0.4, to: 0.6, color: "#BA7517" },
    { from: 0.6, to: 0.8, color: "#97C459" },
    { from: 0.8, to: 1.0, color: "#1D9E75" },
  ];

  const needleRad = (needleAngle * Math.PI) / 180;
  const nx = Math.round((cx + (r - 14) * Math.cos(needleRad)) * 10000) / 10000;
  const ny = Math.round((cy + (r - 14) * Math.sin(needleRad)) * 10000) / 10000;

  return (
    <svg width="160" height="120" viewBox="0 0 160 120">
      {/* Background track */}
      <path
        d={arc(startAngle, endAngle)}
        fill="none"
        stroke="rgba(30,42,56,0.6)"
        strokeWidth="10"
        strokeLinecap="round"
      />
      {/* Colored segments */}
      {segments.map((seg, i) => (
        <path
          key={i}
          d={arc(
            startAngle + seg.from * totalArc,
            startAngle + seg.to * totalArc
          )}
          fill="none"
          stroke={seg.color}
          strokeWidth="10"
          strokeLinecap="round"
          opacity={0.7}
        />
      ))}
      {/* Needle */}
      {score !== null && (
        <line
          x1={cx}
          y1={cy}
          x2={nx}
          y2={ny}
          stroke={getColor(score)}
          strokeWidth="3"
          strokeLinecap="round"
          style={{
            transition: "all 1s cubic-bezier(0.16,1,0.3,1)",
          }}
        />
      )}
      {/* Center dot */}
      <circle cx={cx} cy={cy} r="4" fill={getColor(score)} />
      {/* Score text */}
      <text
        x={cx}
        y={cy + 30}
        textAnchor="middle"
        fill={getColor(score)}
        fontSize="28"
        fontWeight="800"
        fontFamily="var(--font-display), system-ui"
      >
        {score !== null ? score : "—"}
      </text>
    </svg>
  );
}

export function FearGreedStrip() {
  const { t } = useI18n();
  const [data, setData] = useState<FearGreedData | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(
          EXTERNAL.fearGreedApi + "?t=" + Date.now()
        );
        const json = await res.json();
        setData(json);
      } catch {
        setError(true);
      }
    }
    load();
  }, []);

  const score = data ? Math.round(data.score) : null;
  const color = getColor(score);

  const indicators = [
    { label: "Momentum", value: data?.indicators?.momentum?.score },
    { label: "Volatilitate", value: data?.indicators?.volatility?.score },
    { label: "Breadth", value: data?.indicators?.breadth?.score },
  ];

  return (
    <div className="border-y border-border bg-gradient-to-br from-accent-dim/30 to-green-dim/20">
      <div className="section-inner py-12">
        <div className="flex items-center gap-8 flex-wrap justify-between">
          {/* Left: Text */}
          <div className="flex-1 min-w-[240px]">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[11px] font-bold tracking-[0.12em] uppercase text-gold mb-2"
            >
              {t("fg.badge")}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-[family-name:var(--font-display)] text-[clamp(22px,3vw,36px)] font-extrabold tracking-[-0.02em] leading-[1.1] text-text"
            >
              {t("fg.title")}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-sm text-text-secondary leading-[1.7] mt-2 max-w-md"
            >
              {t("fg.subtitle")}
            </motion.p>
            <Link
              href="/fear-greed"
              className="inline-flex items-center gap-1 mt-5 px-5 py-2 text-sm font-bold rounded-xl border border-border text-text hover:border-accent-border hover:bg-white/5 transition-all"
            >
              {t("fg.seeMore")}
            </Link>
          </div>

          {/* Right: Gauge + indicators */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center gap-2"
          >
            <MiniGauge score={score} />
            <span
              className="font-[family-name:var(--font-display)] text-sm font-bold transition-colors duration-500"
              style={{ color }}
            >
              {data?.label_ro || "—"}
            </span>
            <span className="text-[11px] text-text-muted">
              {error
                ? "Date indisponibile"
                : data?.updated_ro
                ? `Actualizat: ${data.updated_ro}`
                : "Se încarcă..."}
            </span>

            {/* Sub-indicators */}
            <div className="flex gap-2 mt-1">
              {indicators.map((ind) => {
                const val = ind.value != null ? Math.round(ind.value) : null;
                return (
                  <div
                    key={ind.label}
                    className="bg-bg-card border border-border rounded-lg px-4 py-2.5 text-center min-w-[75px]"
                  >
                    <div className="text-[9px] font-bold tracking-[0.08em] uppercase text-text-muted mb-0.5">
                      {ind.label}
                    </div>
                    <div
                      className="font-[family-name:var(--font-display)] text-xl font-extrabold transition-colors duration-500"
                      style={{ color: getColor(val) }}
                    >
                      {val !== null ? val : "—"}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}


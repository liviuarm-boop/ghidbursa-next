"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LanguageNotice } from "@/components/ui/LanguageNotice";
import { STOCKS, SECTOR_COLORS } from "@/lib/constants";

interface Stock {
  name: string;
  ticker: string;
  price: number;
  change: number;
  sector: string;
  div: number;
  pe: number;
  cap: number;
  roe: number;
  pb: number;
}

/* ── TradingView chart injected via script (SSR-safe) ── */
function TVChart({ symbol }: { symbol: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    ref.current.innerHTML = "";
    const container = document.createElement("div");
    container.className = "tradingview-widget-container";
    container.style.cssText = "height:100%;width:100%";
    const inner = document.createElement("div");
    inner.className = "tradingview-widget-container__widget";
    inner.style.cssText = "height:calc(100% - 32px);width:100%";
    container.appendChild(inner);
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.async = true;
    script.type = "text/javascript";
    script.textContent = JSON.stringify({
      symbol: `BVB:${symbol}`,
      interval: "D",
      timezone: "Europe/Bucharest",
      theme: "dark",
      style: "1",
      locale: "ro",
      backgroundColor: "#111820",
      gridColor: "rgba(30,42,56,0.8)",
      allow_symbol_change: false,
      calendar: false,
      hide_side_toolbar: true,
      hide_top_toolbar: false,
      hide_legend: false,
      hide_volume: false,
      save_image: false,
      autosize: true,
    });
    container.appendChild(script);
    ref.current.appendChild(container);
  }, [symbol]);
  return <div ref={ref} style={{ height: "100%", width: "100%" }} />;
}

/* ── TradingView Technical Analysis widget ── */
function TVTechnical({ symbol }: { symbol: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    ref.current.innerHTML = "";
    const container = document.createElement("div");
    container.className = "tradingview-widget-container";
    container.style.cssText = "height:100%;width:100%";
    const inner = document.createElement("div");
    inner.className = "tradingview-widget-container__widget";
    inner.style.cssText = "height:calc(100% - 32px);width:100%";
    container.appendChild(inner);
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js";
    script.async = true;
    script.type = "text/javascript";
    script.textContent = JSON.stringify({
      interval: "1D",
      width: "100%",
      isTransparent: true,
      height: 450,
      symbol: `BVB:${symbol}`,
      showIntervalTabs: true,
      displayMode: "multiple",
      locale: "ro",
      colorTheme: "dark",
    });
    container.appendChild(script);
    ref.current.appendChild(container);
  }, [symbol]);
  return <div ref={ref} style={{ height: 450, width: "100%" }} />;
}

/* ── Similar stocks helper ── */
function getSimilarStocks(stock: Stock) {
  return STOCKS.filter(
    (s) => s.ticker !== stock.ticker && s.sector === stock.sector
  ).slice(0, 4);
}

/* ── Tab type ── */
type Tab = "grafic" | "tehnic" | "fundamentale" | "profil";

export function StockDetailContent({ stock }: { stock: Stock }) {
  const isPositive = stock.change >= 0;
  const [activeTab, setActiveTab] = useState<Tab>("grafic");
  const similar = getSimilarStocks(stock);
  const sectorColor = SECTOR_COLORS[stock.sector] || "#6B7A8D";

  const tabs: { id: Tab; label: string }[] = [
    { id: "grafic", label: "Grafic Live" },
    { id: "tehnic", label: "Analiză Tehnică" },
    { id: "fundamentale", label: "Fundamentale" },
    { id: "profil", label: "Profil" },
  ];

  const METRICS = [
    { label: "P/E (Preț/Profit)", value: `~${stock.pe}x`, color: "var(--color-gold)" },
    { label: "Dividend yield est.", value: stock.div > 0 ? `~${stock.div}%` : "—", color: "var(--color-green)" },
    { label: "Capitalizare bursieră", value: `~${stock.cap} mld RON`, color: undefined },
    { label: "ROE", value: `${stock.roe}%`, color: undefined },
    { label: "P/B", value: `${stock.pb}x`, color: undefined },
    { label: "Bursă", value: "BVB Main Market", color: undefined },
    { label: "Monedă", value: "RON", color: undefined },
    { label: "Piață", value: "Principală", color: undefined },
  ];

  return (
    <div className="section-inner pt-[calc(var(--nav-h)+var(--ticker-h)+24px)] pb-20">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
        <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
        <span>›</span>
        <Link href="/screener" className="hover:text-accent transition-colors">Acțiuni BVB</Link>
        <span>›</span>
        <span className="text-text-secondary">{stock.ticker} — {stock.name}</span>
      </div>
      <LanguageNotice />
      {/* ── Company Header ── */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center gap-3.5 mb-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://s3-symbol-logo.tradingview.com/${encodeLogoSlug(stock.ticker)}--600.png`}
            alt={stock.ticker}
            width={50}
            height={50}
            className="rounded-xl bg-white/5"
            onError={(e) => {
              const el = e.currentTarget;
              el.style.display = "none";
            }}
          />
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-[clamp(24px,4vw,36px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-text">
              {stock.name} ({stock.ticker})
            </h1>
            <p className="text-sm text-text-muted mt-1">{stock.ticker} · Bursa de Valori București</p>
          </div>
        </div>
        <div className="flex gap-2 flex-wrap mt-3">
          <span className="tag" style={{ background: `${sectorColor}14`, borderColor: `${sectorColor}33`, color: sectorColor, border: `1px solid ${sectorColor}33` }}>
            {stock.sector}
          </span>
          <span className="tag tag-accent">BVB Main Market</span>
          <span className="tag tag-green">Indice BET ✓</span>
        </div>
      </motion.div>

      {/* ── Price Card ── */}
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="premium-card p-6 mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="font-[family-name:var(--font-display)] text-base font-bold text-accent">{stock.ticker}</span>
          <div className="flex items-center gap-1.5 text-xs text-text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-green" style={{ animation: "pulse-dot 1.5s ease-in-out infinite" }} />
            Date orientative
          </div>
        </div>
        <div className="flex items-baseline gap-3 mb-4">
          <span className="font-[family-name:var(--font-display)] text-[42px] font-extrabold leading-none text-text font-mono">
            {stock.price.toFixed(stock.price < 1 ? 4 : 2)}
          </span>
          <span className="text-base text-text-muted">RON</span>
          <span className={`text-lg font-bold px-3 py-1 rounded-lg ${isPositive ? "text-green bg-green-dim" : "text-[var(--color-red)] bg-red-dim"}`}>
            {isPositive ? "+" : ""}{stock.change.toFixed(2)}%
          </span>
        </div>
        <div className="h-px bg-border mb-4" />
        <div className="grid grid-cols-3 gap-3">
          <div>
            <div className="text-[10px] font-bold tracking-[0.08em] uppercase text-text-muted mb-1">Dividend</div>
            <div className="font-[family-name:var(--font-display)] text-lg font-bold text-green">~{stock.div}%</div>
          </div>
          <div>
            <div className="text-[10px] font-bold tracking-[0.08em] uppercase text-text-muted mb-1">P/E</div>
            <div className="font-[family-name:var(--font-display)] text-lg font-bold text-gold">~{stock.pe}x</div>
          </div>
          <div>
            <div className="text-[10px] font-bold tracking-[0.08em] uppercase text-text-muted mb-1">Capitalizare</div>
            <div className="font-[family-name:var(--font-display)] text-[15px] font-bold text-text">~{stock.cap} mld</div>
          </div>
        </div>
      </motion.div>

      {/* ── Tabs ── */}
      <div className="flex gap-1 bg-white/[0.02] border border-border rounded-xl p-1 w-fit mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 text-[13px] font-semibold rounded-lg border-none transition-all cursor-pointer whitespace-nowrap ${
              activeTab === tab.id ? "bg-border-strong text-text" : "text-text-muted hover:text-text"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ═══ TAB: GRAFIC ═══ */}
      {activeTab === "grafic" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4">
          <div>
            <div className="premium-card overflow-hidden mb-4">
              <div className="flex items-center justify-between px-5 py-3 border-b border-border">
                <span className="font-[family-name:var(--font-display)] text-sm font-bold">Grafic avansat {stock.ticker} — BVB</span>
                <span className="flex items-center gap-1.5 text-xs text-green font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-green" style={{ animation: "pulse-dot 1.5s ease-in-out infinite" }} /> Live
                </span>
              </div>
              <div style={{ height: 520 }}>
                <TVChart symbol={stock.ticker} />
              </div>
            </div>
            {/* Similar companies */}
            {similar.length > 0 && (
              <div className="mt-4">
                <h3 className="font-[family-name:var(--font-display)] text-base font-bold mb-3">Companii similare pe BVB</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {similar.map((s) => (
                    <Link key={s.ticker} href={`/actiune/${s.ticker.toLowerCase()}`}
                      className="bg-bg-card border border-border rounded-xl p-3.5 hover:border-accent-border transition-all block no-underline">
                      <div className="font-[family-name:var(--font-display)] text-[15px] font-bold text-accent mb-1">{s.ticker}</div>
                      <div className="text-[11px] text-text-muted mb-2">{s.name}</div>
                      <div className="text-xs text-green font-semibold">Div: {s.div}%</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          {/* Sidebar */}
          <div className="flex flex-col gap-3.5">
            <div className="bg-bg-card border border-border rounded-xl p-4">
              <h3 className="text-[12px] font-bold tracking-[0.08em] uppercase text-text-muted mb-3">Indicatori cheie</h3>
              {METRICS.map((m) => (
                <div key={m.label} className="flex justify-between items-center py-2.5 border-b border-border last:border-b-0 text-[13px]">
                  <span className="text-text-muted">{m.label}</span>
                  <span className="font-bold text-right" style={m.color ? { color: m.color } : undefined}>{m.value}</span>
                </div>
              ))}
            </div>
            {/* CTA */}
            <div className="rounded-xl p-4 border" style={{ background: "linear-gradient(135deg,rgba(0,212,255,.06),rgba(0,255,148,.04))", borderColor: "rgba(0,212,255,.18)" }}>
              <h3 className="font-[family-name:var(--font-display)] text-sm font-bold mb-1.5">Cumpără {stock.ticker}</h3>
              <p className="text-[13px] text-text-muted mb-3 leading-snug">XTB — comision 0% pe acțiuni BVB până la 100.000 EUR/lună.</p>
              <Link href="/xtb-review" className="block text-center bg-accent text-bg font-bold text-[13px] py-3 rounded-lg hover:opacity-85 transition-opacity mb-2 no-underline">
                Deschide cont XTB gratuit →
              </Link>
              <Link href="/xtb-review" className="block text-center bg-green-dim border border-green-border text-green font-bold text-xs py-2.5 rounded-lg hover:bg-green/10 transition-colors no-underline">
                Trading 212 — 0% comision
              </Link>
              <p className="text-[10px] text-text-muted mt-2 leading-snug opacity-60">Link afiliere — poate genera comision. Investițiile implică riscuri.</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* ═══ TAB: TEHNIC ═══ */}
      {activeTab === "tehnic" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="premium-card overflow-hidden mb-4">
            <div className="flex items-center justify-between px-5 py-3 border-b border-border">
              <span className="font-[family-name:var(--font-display)] text-sm font-bold">Analiză Tehnică {stock.ticker} — Semnale automate</span>
            </div>
            <TVTechnical symbol={stock.ticker} />
          </div>
          <div className="bg-bg-card border border-border rounded-xl p-4 text-sm text-text-muted leading-relaxed">
            <strong className="text-text-secondary">Cum citești semnalele:</strong> <strong>CUMPĂRĂ (BUY)</strong> = indicatorii tehnici sugerează presiune de cumpărare. <strong>VINDE (SELL)</strong> = presiune de vânzare. <strong>NEUTRU</strong> = lipsă semnal clar. Analizele tehnice sunt orientative — nu înlocuiesc analiza fundamentală sau consultanța financiară.
          </div>
        </motion.div>
      )}

      {/* ═══ TAB: FUNDAMENTALE ═══ */}
      {activeTab === "fundamentale" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <MetricCard title="Evaluare bursieră" rows={[
            { label: "P/E (Preț/Profit)", value: `~${stock.pe}x`, color: "var(--color-gold)" },
            { label: "Capitalizare bursieră", value: `~${stock.cap} mld RON` },
            { label: "P/B (Price/Book)", value: `${stock.pb}x` },
            { label: "ROE", value: `${stock.roe}%` },
          ]} />
          <MetricCard title="Dividende" rows={[
            { label: "Randament est. 2026", value: stock.div > 0 ? `~${stock.div}%` : "—", color: "var(--color-green)" },
            { label: "Frecvență plată", value: "Anual" },
            { label: "Impozit dividend RO", value: "8% (reținut la sursă)", color: "var(--color-gold)" },
          ]} />
          <MetricCard title="Companie" rows={[
            { label: "Sector", value: stock.sector },
            { label: "Piață", value: "BVB Main Market" },
            { label: "Monedă", value: "RON" },
          ]} />
          <div className="bg-bg-card border border-border rounded-xl p-4">
            <h3 className="text-[12px] font-bold tracking-[0.08em] uppercase text-text-muted mb-3">Surse date oficiale</h3>
            <div className="flex flex-col gap-2.5 text-[13px]">
              <a href="https://iris.bvb.ro" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">→ IRIS BVB — rapoarte financiare</a>
              <a href="https://www.bvb.ro" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">→ BVB.ro — profil companie</a>
              <a href={`https://simplywall.st/stocks/ro/energy/bvb-${stock.ticker.toLowerCase()}`} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">→ Simply Wall St — analiză</a>
            </div>
          </div>
        </motion.div>
      )}

      {/* ═══ TAB: PROFIL ═══ */}
      {activeTab === "profil" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-bg-card border border-border rounded-xl p-5">
            <h3 className="text-[12px] font-bold tracking-[0.08em] uppercase text-text-muted mb-3">Despre {stock.name}</h3>
            <div className="text-[14px] text-text-secondary/85 leading-[1.8]">
              <p className="mb-3">{stock.name} ({stock.ticker}) este o companie listată pe piața principală a Bursei de Valori București, din sectorul {stock.sector}.</p>
              <p className="mb-3">Acțiunea se tranzacționează în RON și face parte din indicele <strong className="text-text">BET</strong>.</p>
              <p>Pentru a cumpăra acțiuni {stock.ticker}, ai nevoie de un cont la un broker care oferă acces la BVB. Recomandăm să <Link href="/brokeri" className="text-accent hover:underline">compari brokerii disponibili</Link> înainte de a deschide un cont.</p>
            </div>
          </div>
          <div className="bg-bg-card border border-border rounded-xl p-5">
            <h3 className="text-[12px] font-bold tracking-[0.08em] uppercase text-text-muted mb-3">Date rapide</h3>
            {[
              { label: "Simbol BVB", value: stock.ticker, color: "var(--color-accent)" },
              { label: "Piața", value: "BVB Main Market" },
              { label: "Indice", value: "BET ✓", color: "var(--color-green)" },
              { label: "Sector", value: stock.sector },
              { label: "Capitalizare", value: `~${stock.cap} mld RON` },
            ].map((r) => (
              <div key={r.label} className="flex justify-between items-center py-2.5 border-b border-border last:border-b-0 text-[13px]">
                <span className="text-text-muted">{r.label}</span>
                <span className="font-bold" style={r.color ? { color: r.color } : undefined}>{r.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* ── Actions ── */}
      <div className="flex gap-3 flex-wrap mt-8 mb-6">
        <Link href="/screener" className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-xl border border-border text-text hover:border-accent-border transition-all no-underline">
          <ArrowLeft size={16} /> Înapoi la Screener
        </Link>
        <Link href="/brokeri" className="btn-glow inline-flex items-center px-5 py-2.5 text-sm font-bold bg-accent text-bg rounded-xl hover:bg-accent/90 transition-all no-underline">
          Cumpără {stock.ticker} →
        </Link>
      </div>

      {/* ── Risk/disclaimer ── */}
      <div className="p-4 rounded-xl text-[12px] text-text-muted leading-relaxed border" style={{ background: "rgba(255,184,0,.04)", borderColor: "rgba(255,184,0,.12)" }}>
        Graficele sunt furnizate de TradingView. Datele de preț sunt în timp real sau cu delay de 15 minute. Investițiile implică riscuri. Nu constituie recomandare de investiție. Verificați datele oficiale pe <a href="https://iris.bvb.ro" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">iris.bvb.ro</a>.
      </div>
    </div>
  );
}

/* ── Reusable metric card ── */
function MetricCard({ title, rows }: { title: string; rows: { label: string; value: string; color?: string }[] }) {
  return (
    <div className="bg-bg-card border border-border rounded-xl p-4">
      <h3 className="text-[12px] font-bold tracking-[0.08em] uppercase text-text-muted mb-3">{title}</h3>
      {rows.map((r) => (
        <div key={r.label} className="flex justify-between items-center py-2.5 border-b border-border last:border-b-0 text-[13px]">
          <span className="text-text-muted">{r.label}</span>
          <span className="font-bold" style={r.color ? { color: r.color } : undefined}>{r.value}</span>
        </div>
      ))}
    </div>
  );
}

/* ── Logo URL helper — maps ticker to TradingView logo slug ── */
function encodeLogoSlug(ticker: string): string {
  const map: Record<string, string> = {
    SNP: "omv-petrom-sa-reg-s",
    TLV: "banca-transilvania-cluj-ron1000",
    H2O: "speeh-hidroelectrica-sa",
    SNG: "societatea-national-gdr-regs",
    TGN: "sntgn-transgaz-medias",
    TEL: "cntee-transelectrica-bucuresti",
    BRD: "brd-gr-soci-generale-ln-1",
    FP: "fondul-proprietatea-sa-fund",
    DIGI: "digi-communications",
    ONE: "one-united-properties",
    EL: "electrica-sa",
    M: "medlife",
    SFG: "sphera-franchise-group",
    TTS: "transport-trade-services",
    COTE: "conpet-sa-ploiesti",
    AQ: "aquila-part-prod",
    WINE: "purcari-wineries",
    TRP: "teraplast",
    BVB: "bursa-de-valori-bucuresti",
    ALR: "alro-slatina",
    SNN: "nuclearelectrica",
    MED: "medlife",
  };
  return map[ticker] || ticker.toLowerCase();
}

"use client";

import { useState, useMemo, useCallback } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import Link from "next/link";
import {
  Search, ArrowUpDown, TrendingUp, TrendingDown,
  ExternalLink, BarChart2, RotateCcw, LayoutGrid, List
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { STOCKS, SECTOR_COLORS } from "@/lib/constants";
import { AdvancedRealTimeChart, MiniChart } from "react-ts-tradingview-widgets";
import { BrokerLogo } from "@/components/ui/BrokerLogo";

// ── Sector options (RO names are the data keys; EN labels for display) ──
const SECTORS = ["Energie", "Banking", "Utilități", "Telecom", "Consum", "Imobiliare", "Sănătate", "Industrie", "Financiar"];
const SECTOR_EN: Record<string, string> = {
  "Energie": "Energy", "Banking": "Banking", "Utilități": "Utilities",
  "Telecom": "Telecom", "Consum": "Consumer", "Imobiliare": "Real Estate",
  "Sănătate": "Healthcare", "Industrie": "Industry", "Financiar": "Financial",
};

export function ScreenerContent() {
  const { t, locale } = useI18n();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // Read initial state from URL params, fallback to defaults
  const [search, setSearch] = useState(searchParams.get("q") ?? "");
  const [sectorFilter, setSectorFilter] = useState(searchParams.get("sector") ?? "");
  const [divMin, setDivMin] = useState(Number(searchParams.get("divMin")) || 0);
  const [peMax, setPeMax] = useState(Number(searchParams.get("peMax")) || 999);
  const [sortBy, setSortBy] = useState<"name" | "price" | "change" | "div" | "pe" | "cap" | "roe" | "pb">(
    (searchParams.get("sort") as "name" | "price" | "change" | "div" | "pe" | "cap" | "roe" | "pb" | null) ?? "cap"
  );
  const [sortDir, setSortDir] = useState<"asc" | "desc">(
    (searchParams.get("dir") as "asc" | "desc") ?? "desc"
  );
  const [selectedStock, setSelectedStock] = useState<string>("BVB:SNP");
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");

  // Sync filters to URL (shallow replace, no page reload)
  const syncURL = useCallback(
    (overrides: Record<string, string | number>) => {
      const params = new URLSearchParams();
      const state = {
        q: search,
        sector: sectorFilter,
        divMin: String(divMin),
        peMax: String(peMax),
        sort: sortBy,
        dir: sortDir,
        ...Object.fromEntries(Object.entries(overrides).map(([k, v]) => [k, String(v)])),
      };
      // Only add non-default params to keep URL clean
      if (state.q) params.set("q", state.q);
      if (state.sector) params.set("sector", state.sector);
      if (state.divMin !== "0") params.set("divMin", state.divMin);
      if (state.peMax !== "999") params.set("peMax", state.peMax);
      if (state.sort !== "cap") params.set("sort", state.sort);
      if (state.dir !== "desc") params.set("dir", state.dir);

      const qs = params.toString();
      router.replace(`${pathname}${qs ? `?${qs}` : ""}`, { scroll: false });
    },
    [search, sectorFilter, divMin, peMax, sortBy, sortDir, router, pathname]
  );

  const filtered = useMemo(() =>
    STOCKS
      .filter((s) => {
        const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
          s.ticker.toLowerCase().includes(search.toLowerCase()) ||
          s.sector.toLowerCase().includes(search.toLowerCase());
        const matchSector = !sectorFilter || s.sector === sectorFilter;
        const matchDiv = s.div >= divMin;
        const matchPE = s.pe <= peMax || peMax === 999;
        return matchSearch && matchSector && matchDiv && matchPE;
      })
      .sort((a, b) => {
        const dir = sortDir === "asc" ? 1 : -1;
        if (sortBy === "name") return a.name.localeCompare(b.name) * dir;
        return (Number(a[sortBy] || 0) - Number(b[sortBy] || 0)) * dir;
      }),
    [search, sectorFilter, divMin, peMax, sortBy, sortDir]
  );

  // Stats
  const avgDiv = filtered.length > 0
    ? (filtered.reduce((sum, s) => sum + s.div, 0) / filtered.length).toFixed(1)
    : "0";
  const avgPE = filtered.length > 0
    ? (filtered.reduce((sum, s) => sum + s.pe, 0) / filtered.length).toFixed(1)
    : "0";

  const toggleSort = (col: typeof sortBy) => {
    const newDir = sortBy === col ? (sortDir === "asc" ? "desc" : "asc") : (col === "name" ? "asc" : "desc");
    setSortBy(col);
    setSortDir(newDir);
    syncURL({ sort: col, dir: newDir });
  };

  const resetFilters = () => {
    setSearch(""); setSectorFilter(""); setDivMin(0); setPeMax(999);
    router.replace(pathname, { scroll: false });
  };

  const hasActiveFilters = search || sectorFilter || divMin > 0 || peMax < 999;

  return (
    <div className="section-inner pt-[calc(var(--nav-h)+var(--ticker-h)+24px)] pb-20">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
        <Link href="/" className="hover:text-accent transition-colors">{t("common.home")}</Link>
        <span>›</span>
        <span className="text-text-secondary">{t("nav.screener")}</span>
      </div>

      {/* ── Header — matching original ── */}
      <motion.div
        variants={fadeUp}
        initial="initial"
        animate="animate"
        className="mb-8"
      >
        <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-accent bg-accent-dim border border-accent-border px-3 py-1.5 rounded-full mb-4">
          {t("screener.badge")}
        </span>
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(22px,5vw,38px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-text mb-3">
          {t("screener.title1")}<br />
          <span className="gradient-text">{t("screener.title2")}</span>
        </h1>
        <p className="text-base text-text-secondary max-w-[600px] leading-[1.7]">
          {t("screener.subtitle")}
        </p>
        <div className="flex items-center gap-1.5 mt-2 text-xs text-text-muted">
          <span className="w-[5px] h-[5px] rounded-full bg-green inline-block" style={{ animation: "pulse-dot 1.5s ease-in-out infinite" }} />
          {t("common.dataSource")}
        </div>
      </motion.div>

      {/* ── Broker CTA Banner ── */}
      <motion.div
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ delay: 0.05 }}
        className="mb-6 flex items-center justify-between gap-4 flex-wrap p-4 rounded-xl border border-accent-border"
        style={{ background: "linear-gradient(135deg, rgba(0,212,255,0.06), rgba(0,255,148,0.04))" }}
      >
        <div className="flex items-center gap-3 flex-1 min-w-[200px]">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 text-lg" style={{ background: "rgba(0,212,255,0.1)" }}>📈</div>
          <div>
            <div className="font-[family-name:var(--font-display)] font-bold text-sm text-text">{t("screener.brokerCTA.title")}</div>
            <div className="text-xs text-text-muted mt-0.5">{t("screener.brokerCTA.subtitle")}</div>
          </div>
        </div>
        <div className="flex gap-2 flex-shrink-0 flex-wrap">
          <a href="https://geolink.xtb.com/avhBq" target="_blank" rel="nofollow noopener sponsored" className="btn-glow inline-flex items-center px-4 py-2.5 text-[13px] font-bold bg-accent text-bg rounded-lg hover:bg-accent/90 transition-all">
            {t("screener.ctaXTB")}
          </a>
          <a href="https://www.500affiliates.com/Home.aspx?id=139468" target="_blank" rel="nofollow noopener sponsored" className="inline-flex items-center px-4 py-2 text-[13px] font-bold rounded-lg border border-accent-border text-accent hover:bg-accent-dim transition-all">
            Plus500
          </a>
        </div>
      </motion.div>

      {/* ── Main Chart Widget ── */}
      <motion.div
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ delay: 0.1 }}
        className="mb-10 h-[500px] rounded-2xl overflow-hidden border border-border premium-card"
      >
        <AdvancedRealTimeChart
          symbol={selectedStock}
          theme="dark"
          autosize
          locale={"ro" as "en"}
          hide_side_toolbar={false}
          enable_publishing={false}
          allow_symbol_change={true}
          style="1"
          backgroundColor="#111820"
        />
      </motion.div>

      {/* ── Filters — matching the original ── */}
      <motion.div
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ delay: 0.15 }}
        className="flex gap-3 mb-5 flex-wrap items-end"
      >
        {/* Search */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold tracking-[0.08em] uppercase text-text-muted">{t("screener.search")}</label>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder={t("screener.search")}
              value={search}
              onChange={(e) => { setSearch(e.target.value); syncURL({ q: e.target.value }); }}
              className="w-[240px] pl-9 pr-3 py-2.5 bg-bg-card border border-border rounded-lg text-sm text-text placeholder:text-text-muted focus:border-accent focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Sector */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold tracking-[0.08em] uppercase text-text-muted">{t("screener.sector")}</label>
          <select
            value={sectorFilter}
            onChange={(e) => { setSectorFilter(e.target.value); syncURL({ sector: e.target.value }); }}
            className="w-[160px] py-2.5 px-3 bg-bg-card border border-border rounded-lg text-sm text-text cursor-pointer focus:border-accent focus:outline-none transition-colors appearance-none"
            style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%235A6A7D' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center" }}
          >
            <option value="">{t("screener.sector")}</option>
            {SECTORS.map(s => <option key={s} value={s}>{locale === "en" ? (SECTOR_EN[s] ?? s) : s}</option>)}
          </select>
        </div>

        {/* Dividend min */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold tracking-[0.08em] uppercase text-text-muted">{t("screener.divMin")}</label>
          <select
            value={divMin}
            onChange={(e) => { setDivMin(Number(e.target.value)); syncURL({ divMin: e.target.value }); }}
            className="w-[160px] py-2.5 px-3 bg-bg-card border border-border rounded-lg text-sm text-text cursor-pointer focus:border-accent focus:outline-none transition-colors appearance-none"
            style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%235A6A7D' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center" }}
          >
            <option value={0}>{t("common.all")}</option>
            <option value={3}>≥ 3%</option>
            <option value={5}>≥ 5%</option>
            <option value={7}>≥ 7%</option>
            <option value={9}>≥ 9%</option>
          </select>
        </div>

        {/* P/E max */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold tracking-[0.08em] uppercase text-text-muted">{t("screener.peMax")}</label>
          <select
            value={peMax}
            onChange={(e) => { setPeMax(Number(e.target.value)); syncURL({ peMax: e.target.value }); }}
            className="w-[160px] py-2.5 px-3 bg-bg-card border border-border rounded-lg text-sm text-text cursor-pointer focus:border-accent focus:outline-none transition-colors appearance-none"
            style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%235A6A7D' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center" }}
          >
            <option value={999}>{t("common.all")}</option>
            <option value={10}>≤ 10x</option>
            <option value={15}>≤ 15x</option>
            <option value={20}>≤ 20x</option>
          </select>
        </div>

        {/* Reset */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold tracking-[0.08em] uppercase text-text-muted">&nbsp;</label>
          <button
            onClick={resetFilters}
            disabled={!hasActiveFilters}
            className="flex items-center gap-1.5 py-2.5 px-4 bg-transparent border border-border rounded-lg text-sm text-text-muted hover:border-text hover:text-text transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <RotateCcw size={14} /> {t("common.reset")}
          </button>
        </div>
      </motion.div>

      <motion.div
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ delay: 0.2 }}
        className="flex gap-3 mb-6 flex-wrap items-center justify-between"
      >
        <div className="flex gap-3 flex-wrap">
          <div className="bg-bg-card border border-border rounded-lg px-4 py-2.5 text-[13px] text-text-muted">
            {t("common.companies")}: <strong className="text-text">{filtered.length}</strong>
          </div>
          <div className="bg-bg-card border border-border rounded-lg px-4 py-2.5 text-[13px] text-text-muted">
            {t("common.avgDiv")}: <strong className="text-text">{avgDiv}%</strong>
          </div>
          <div className="bg-bg-card border border-border rounded-lg px-4 py-2.5 text-[13px] text-text-muted">
            {t("common.avgPE")}: <strong className="text-text">{avgPE}x</strong>
          </div>
        </div>
        {/* View toggle */}
        <div className="flex border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => setViewMode("table")}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold transition-colors ${
              viewMode === "table" ? "bg-accent text-bg" : "text-text-muted hover:text-text"
            }`}
          >
            <List size={14} /> {t("screener.table")}
          </button>
          <button
            onClick={() => setViewMode("cards")}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold transition-colors ${
              viewMode === "cards" ? "bg-accent text-bg" : "text-text-muted hover:text-text"
            }`}
          >
            <LayoutGrid size={14} /> {t("screener.cards")}
          </button>
        </div>
      </motion.div>

      {/* ── Cards Grid View ── */}
      {viewMode === "cards" && (
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8"
        >
          {filtered.map((stock) => (
            <Link
              key={stock.ticker}
              href={`/actiune/${stock.ticker.toLowerCase()}`}
              className="bg-bg-card border border-border rounded-xl p-5 block no-underline hover:border-accent-border transition-colors"
            >
              {/* Logo + ticker + change */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <BrokerLogo src={stock.logoUrl} alt={stock.name} size={32} className="shrink-0" />
                  <span className="font-[family-name:var(--font-display)] text-lg font-bold text-accent">
                    {stock.ticker}
                  </span>
                </div>
                <span
                  className={`text-xs font-bold px-2 py-1 rounded-md ${
                    stock.change >= 0
                      ? "text-green bg-green-dim/10"
                      : "text-[var(--color-red)] bg-red-dim/10"
                  }`}
                >
                  {stock.change >= 0 ? "+" : ""}{stock.change.toFixed(2)}%
                </span>
              </div>
              <div className="text-xs text-text-muted mb-1 truncate">{stock.name}</div>
              <div className="font-mono text-xl font-bold text-text mb-3">
                {stock.price.toFixed(stock.price < 1 ? 3 : 2)} <span className="text-xs text-text-muted font-sans">RON</span>
              </div>

              {/* TradingView Mini Chart */}
              <div className="h-[80px] -mx-5 mb-3 overflow-hidden">
                <MiniChart
                  symbol={`BVB:${stock.ticker}`}
                  width="100%"
                  height={80}
                  dateRange="1M"
                  colorTheme="dark"
                  locale="en"
                  isTransparent
                />
              </div>

              <div
                className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border mb-3"
                style={{
                  background: `${SECTOR_COLORS[stock.sector] || "#6B7A8D"}18`,
                  color: SECTOR_COLORS[stock.sector] || "#6B7A8D",
                  borderColor: `${SECTOR_COLORS[stock.sector] || "#6B7A8D"}33`,
                }}
              >
                {locale === "en" ? (SECTOR_EN[stock.sector] ?? stock.sector) : stock.sector}
              </div>
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-border">
                <div className="text-center">
                  <div className="text-[9px] uppercase text-text-muted font-bold tracking-wider">Div</div>
                  <div className="text-sm font-bold text-green">{stock.div > 0 ? `${stock.div}%` : "—"}</div>
                </div>
                <div className="text-center">
                  <div className="text-[9px] uppercase text-text-muted font-bold tracking-wider">P/E</div>
                  <div className="text-sm font-bold text-text">{stock.pe}x</div>
                </div>
                <div className="text-center">
                  <div className="text-[9px] uppercase text-text-muted font-bold tracking-wider">ROE</div>
                  <div className="text-sm font-bold text-text">{stock.roe}%</div>
                </div>
              </div>
            </Link>
          ))}
        </motion.div>
      )}

      {/* ── Data Table ── */}
      {viewMode === "table" && (<motion.div
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ delay: 0.25 }}
        className="overflow-x-auto rounded-2xl border border-border bg-bg-card shadow-xl"
      >
        <table className="w-full border-collapse min-w-[1000px] text-[12px]">
          <thead>
            <tr className="bg-white/[0.03]">
              <th className="p-3 text-left text-[11px] font-bold tracking-[0.1em] uppercase text-text-muted border-b border-border cursor-pointer hover:text-text transition-colors" onClick={() => toggleSort("name")}>
                <span className="inline-flex items-center gap-1">{t("screener.col.company")} <ArrowUpDown size={12} /></span>
              </th>
              <th className="p-3 text-left text-[11px] font-bold tracking-[0.1em] uppercase text-text-muted border-b border-border">{t("screener.col.sector")}</th>
              <th className="p-3 text-right text-[11px] font-bold tracking-[0.1em] uppercase text-text-muted border-b border-border cursor-pointer hover:text-text transition-colors" onClick={() => toggleSort("price")}>
                <span className="inline-flex items-center gap-1 justify-end">{t("screener.col.price")} <ArrowUpDown size={12} /></span>
              </th>
              <th className="p-3 text-right text-[11px] font-bold tracking-[0.1em] uppercase text-text-muted border-b border-border cursor-pointer hover:text-text transition-colors" onClick={() => toggleSort("change")}>
                <span className="inline-flex items-center gap-1 justify-end">{t("screener.col.change")} <ArrowUpDown size={12} /></span>
              </th>
              <th className="p-3 text-right text-[11px] font-bold tracking-[0.1em] uppercase text-text-muted border-b border-border cursor-pointer hover:text-text transition-colors" onClick={() => toggleSort("cap")}>
                <span className="inline-flex items-center gap-1 justify-end">{t("screener.col.cap")} <ArrowUpDown size={12} /></span>
              </th>
              <th className="p-3 text-right text-[11px] font-bold tracking-[0.1em] uppercase text-text-muted border-b border-border cursor-pointer hover:text-text transition-colors" onClick={() => toggleSort("pe")}>
                <span className="inline-flex items-center gap-1 justify-end">P/E <ArrowUpDown size={12} /></span>
              </th>
              <th className="p-3 text-right text-[11px] font-bold tracking-[0.1em] uppercase text-text-muted border-b border-border cursor-pointer hover:text-text transition-colors" onClick={() => toggleSort("div")}>
                <span className="inline-flex items-center gap-1 justify-end">Div. Yield <ArrowUpDown size={12} /></span>
              </th>
              <th className="p-3 text-right text-[11px] font-bold tracking-[0.1em] uppercase text-text-muted border-b border-border">ROE / P/B</th>
              <th className="p-3 text-center text-[11px] font-bold tracking-[0.1em] uppercase text-text-muted border-b border-border">{t("screener.col.actions")}</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {filtered.map((stock, i) => (
                <motion.tr
                  key={stock.ticker}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: i < 20 ? i * 0.02 : 0 }}
                  onClick={() => setSelectedStock(`BVB:${stock.ticker}`)}
                  className={`border-b border-border transition-colors cursor-pointer group ${selectedStock === `BVB:${stock.ticker}` ? 'bg-accent-dim/30' : 'hover:bg-white/[0.04]'}`}
                >
                  <td className="p-3 font-semibold text-text">
                    <div className="flex items-center gap-2">
                      <BrokerLogo src={stock.logoUrl} alt={stock.name} size={28} className="shrink-0" />
                      <div className="flex flex-col">
                        <Link href={`/actiune/${stock.ticker.toLowerCase()}`} className="text-accent font-bold mb-0.5 hover:underline" onClick={(e) => e.stopPropagation()}>
                          {stock.ticker}
                        </Link>
                        <span className="text-text-secondary text-xs">{stock.name}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-3 text-xs text-text-muted">
                    <span
                      className="px-2.5 py-1 rounded-md border border-border inline-block text-[10px] font-bold uppercase tracking-wider"
                      style={{
                        background: `${SECTOR_COLORS[stock.sector] || "#6B7A8D"}18`,
                        color: SECTOR_COLORS[stock.sector] || "#6B7A8D",
                        borderColor: `${SECTOR_COLORS[stock.sector] || "#6B7A8D"}33`,
                      }}
                    >
                      {locale === "en" ? (SECTOR_EN[stock.sector] ?? stock.sector) : stock.sector}
                    </span>
                  </td>
                  <td className="p-3 text-right font-mono font-bold text-sm">
                    {stock.price.toFixed(stock.price < 1 ? 3 : 2)}
                  </td>
                  <td className="p-3 text-right font-bold">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs ${stock.change >= 0 ? "text-green bg-green-dim/10" : "text-[var(--color-red)] bg-red-dim/10"}`}>
                      {stock.change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      {stock.change >= 0 ? "+" : ""}{stock.change.toFixed(2)}%
                    </span>
                  </td>
                  <td className="p-3 text-right text-text-secondary">
                    {stock.cap.toFixed(1)} <span className="text-xs text-text-muted">mld</span>
                  </td>
                  <td className="p-3 text-right">
                    <span className="text-text font-bold">{stock.pe}</span><span className="text-text-muted text-xs">x</span>
                  </td>
                  <td className="p-3 text-right">
                    {stock.div > 0 ? (
                      <span className="text-accent2 font-bold bg-green-dim/10 px-2 py-1 rounded-md">{stock.div}%</span>
                    ) : (
                      <span className="text-text-muted">—</span>
                    )}
                  </td>
                  <td className="p-3 text-right text-text-secondary text-xs">
                    {stock.roe}% / {stock.pb}x
                  </td>
                  <td className="p-3 text-center">
                    <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => e.stopPropagation()}>
                      <a
                        href={`https://ro.tradingview.com/chart/?symbol=BVB%3A${stock.ticker}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-bg border border-border text-text hover:text-accent hover:border-accent transition-colors"
                        title={t("screener.openTradingView")}
                      >
                        <BarChart2 size={16} />
                      </a>
                      <a
                        href={`https://finance.yahoo.com/quote/${stock.ticker}.RO`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-bg border border-border text-text hover:text-purple hover:border-purple transition-colors"
                        title={t("screener.openYahoo")}
                      >
                        <ExternalLink size={16} />
                      </a>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>

        {/* No results */}
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-text mb-2">{t("common.noResults")}</h3>
            <p className="text-sm text-text-muted mb-4">{t("common.noResultsDesc")}</p>
            <button onClick={resetFilters} className="text-accent text-sm font-bold hover:underline">
              {t("common.resetFilters")}
            </button>
          </div>
        )}
      </motion.div>)}

      {/* ── Data Note ── */}
      <div className="mt-5 p-4 rounded-xl text-[13px] text-text-muted leading-relaxed border" style={{ background: "rgba(0,212,255,0.04)", borderColor: "rgba(0,212,255,0.12)" }}>
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-green mr-1.5 align-middle" />
        <strong className="text-text-secondary">{t("common.livePrice")}</strong> {t("common.livePriceDesc")}
        {t("screener.dataNoteLink")} <a href="https://iris.bvb.ro" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">iris.bvb.ro</a> {t("screener.dataNoteAfter")}
        {t("common.notFinancialAdvice")}
      </div>

      {/* ── Info Box ── */}
      <div className="mt-6 p-6 bg-white/5 border border-border rounded-2xl">
        <h4 className="font-[family-name:var(--font-display)] font-bold text-sm mb-2 text-text">{t("common.financialIndicators")}</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-text-muted leading-relaxed">
          <p><strong className="text-text-secondary">{t("common.pe")}</strong> {t("common.peDesc")}</p>
          <p><strong className="text-text-secondary">{t("common.divYield")}</strong> {t("common.divYieldDesc")}</p>
          <p><strong className="text-text-secondary">{t("common.roe")}</strong> {t("common.roeDesc")}</p>
          <p><strong className="text-text-secondary">{t("common.pb")}</strong> {t("common.pbDesc")}</p>
        </div>
      </div>

      {/* ── Affiliate Disclosure ── */}
      <div className="mt-6 p-4 rounded-xl border border-border text-[12px] text-text-muted leading-relaxed">
        <strong className="text-text-secondary">{t("common.transparency")}</strong> {t("common.transparencyDesc")}
      </div>
    </div>
  );
}

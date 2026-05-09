"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Plus, X } from "lucide-react";
import { STOCKS, SECTOR_COLORS } from "@/lib/constants";

const MAX_COMPARE = 4;

export function CompareContent() {
  const [selected, setSelected] = useState<string[]>(["SNP", "TLV"]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  const addStock = (ticker: string) => {
    if (selected.length < MAX_COMPARE && !selected.includes(ticker)) {
      setSelected([...selected, ticker]);
    }
    setSearchOpen(false);
    setSearch("");
  };

  const removeStock = (ticker: string) =>
    setSelected(selected.filter((t) => t !== ticker));

  const compared = STOCKS.filter((s) => selected.includes(s.ticker));
  const searchResults = search
    ? STOCKS.filter(
        (s) =>
          !selected.includes(s.ticker) &&
          (s.ticker.toLowerCase().includes(search.toLowerCase()) ||
            s.name.toLowerCase().includes(search.toLowerCase()))
      ).slice(0, 6)
    : [];

  const METRICS: { key: string; label: string; unit: string; higher: "better" | "worse" | "neutral" }[] = [
    { key: "price", label: "Preț (RON)", unit: "", higher: "neutral" },
    { key: "change", label: "Variație (%)", unit: "%", higher: "better" },
    { key: "cap", label: "Capitalizare (mld)", unit: " mld", higher: "neutral" },
    { key: "pe", label: "P/E", unit: "x", higher: "worse" },
    { key: "div", label: "Dividend Yield", unit: "%", higher: "better" },
    { key: "roe", label: "ROE", unit: "%", higher: "better" },
    { key: "pb", label: "P/B", unit: "x", higher: "worse" },
  ];

  return (
    <div className="section-inner pt-[calc(var(--nav-h)+var(--ticker-h)+24px)] pb-20">
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
        <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
        <span>›</span>
        <span className="text-text-secondary">Compară Acțiuni</span>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-accent bg-accent-dim border border-accent-border px-3 py-1.5 rounded-full mb-4">
          Comparator · Exclusiv GhidBursa
        </span>
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(22px,5vw,38px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-text mb-3">
          Compară acțiuni <span className="gradient-text">BVB.</span>
        </h1>
        <p className="text-base text-text-secondary max-w-[600px] leading-[1.7]">
          Selectează până la {MAX_COMPARE} acțiuni și compară instantaneu P/E, dividend yield, ROE și alte metrici cheie.
        </p>
      </motion.div>

      {/* Stock picker */}
      <div className="flex flex-wrap gap-3 mb-8 items-center">
        {compared.map((stock) => (
          <div
            key={stock.ticker}
            className="flex items-center gap-2 bg-bg-card border border-border rounded-xl px-4 py-3"
          >
            <span className="font-[family-name:var(--font-display)] font-bold text-accent text-sm">
              {stock.ticker}
            </span>
            <span className="text-xs text-text-muted">{stock.name}</span>
            <button
              onClick={() => removeStock(stock.ticker)}
              className="ml-1 p-0.5 rounded text-text-muted hover:text-red transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        ))}
        {selected.length < MAX_COMPARE && (
          <div className="relative">
            {!searchOpen ? (
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-1.5 bg-bg-card border border-dashed border-accent-border rounded-xl px-4 py-3 text-sm text-accent font-bold hover:bg-accent-dim/20 transition-colors"
              >
                <Plus size={16} /> Adaugă acțiune
              </button>
            ) : (
              <div className="relative">
                <input
                  autoFocus
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onBlur={() => setTimeout(() => { setSearchOpen(false); setSearch(""); }, 200)}
                  placeholder="Caută ticker..."
                  className="w-[200px] px-4 py-3 bg-bg-card border border-accent-border rounded-xl text-sm text-text focus:outline-none"
                />
                {searchResults.length > 0 && (
                  <div className="absolute top-full left-0 mt-1 w-full bg-bg-card border border-border rounded-xl overflow-hidden z-50 shadow-xl">
                    {searchResults.map((s) => (
                      <button
                        key={s.ticker}
                        onMouseDown={() => addStock(s.ticker)}
                        className="w-full text-left px-4 py-2.5 text-sm hover:bg-white/5 transition-colors"
                      >
                        <span className="font-bold text-accent mr-2">{s.ticker}</span>
                        <span className="text-text-muted">{s.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Comparison table */}
      {compared.length >= 2 ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-x-auto rounded-2xl border border-border bg-bg-card"
        >
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr className="bg-white/[0.03]">
                <th className="p-4 text-left text-[11px] font-bold tracking-[0.1em] uppercase text-text-muted border-b border-border w-[180px]">
                  Metric
                </th>
                {compared.map((stock) => (
                  <th
                    key={stock.ticker}
                    className="p-4 text-center text-[11px] font-bold tracking-[0.1em] uppercase text-accent border-b border-border"
                  >
                    <Link href={`/actiune/${stock.ticker.toLowerCase()}`} className="hover:underline">
                      {stock.ticker}
                    </Link>
                    <div className="text-[10px] text-text-muted font-normal normal-case mt-0.5">
                      {stock.name}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Sector row */}
              <tr className="border-b border-border">
                <td className="p-4 text-text-muted font-bold">Sector</td>
                {compared.map((stock) => (
                  <td key={stock.ticker} className="p-4 text-center">
                    <span
                      className="px-2.5 py-1 rounded-md border text-[10px] font-bold uppercase tracking-wider"
                      style={{
                        background: `${SECTOR_COLORS[stock.sector] || "#6B7A8D"}18`,
                        color: SECTOR_COLORS[stock.sector] || "#6B7A8D",
                        borderColor: `${SECTOR_COLORS[stock.sector] || "#6B7A8D"}33`,
                      }}
                    >
                      {stock.sector}
                    </span>
                  </td>
                ))}
              </tr>
              {/* Metric rows */}
              {METRICS.map((metric) => {
                const values = compared.map((s) => Number((s as unknown as Record<string, unknown>)[metric.key]) || 0);
                const best =
                  metric.higher === "better"
                    ? Math.max(...values)
                    : metric.higher === "worse"
                    ? Math.min(...values)
                    : null;

                return (
                  <tr key={metric.key} className="border-b border-border hover:bg-white/[0.02] transition-colors">
                    <td className="p-4 text-text-muted font-bold">{metric.label}</td>
                    {compared.map((stock) => {
                      const val = Number((stock as unknown as Record<string, unknown>)[metric.key]) || 0;
                      const isBest = best !== null && val === best && compared.length > 1;
                      const isChange = metric.key === "change";
                      return (
                        <td key={stock.ticker} className="p-4 text-center">
                          <span
                            className={`font-[family-name:var(--font-display)] text-lg font-bold ${
                              isBest
                                ? "text-green"
                                : isChange
                                ? val >= 0
                                  ? "text-green"
                                  : "text-[var(--color-red)]"
                                : "text-text"
                            }`}
                          >
                            {isChange && val >= 0 ? "+" : ""}
                            {metric.key === "price"
                              ? val.toFixed(val < 1 ? 3 : 2)
                              : metric.key === "cap"
                              ? val.toFixed(1)
                              : val}
                            <span className="text-xs text-text-muted font-normal">
                              {metric.unit}
                            </span>
                          </span>
                          {isBest && (
                            <div className="text-[9px] text-green font-bold mt-0.5">✓ Mai bun</div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </motion.div>
      ) : (
        <div className="text-center py-16 bg-bg-card border border-border rounded-2xl">
          <p className="text-text-muted text-sm">Selectează cel puțin 2 acțiuni pentru comparare.</p>
        </div>
      )}

      <div className="mt-6 p-4 rounded-xl border border-border text-[12px] text-text-muted leading-relaxed">
        <strong className="text-text-secondary">Notă:</strong> Datele sunt orientative. Verificați datele oficiale pe{" "}
        <a href="https://iris.bvb.ro" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
          iris.bvb.ro
        </a>{" "}
        înainte de orice decizie. Nu constituie consultanță financiară.
      </div>
    </div>
  );
}

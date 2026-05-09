"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const AVG_INFLATION = 0.046; // 4.6% average Romanian inflation

const ASSETS_CONFIG = {
  bvb: { label: "BVB — Indice BET", color: "var(--color-accent)", defaultRate: 11.5, note: "Dividende reinvestite", tax: 0.10 },
  fidelis: { label: "Titluri Fidelis", color: "var(--color-green)", defaultRate: 6.5, note: "Impozit 0%", tax: 0 },
  depozit: { label: "Depozit bancar", color: "var(--color-gold)", defaultRate: 5.2, note: "Impozit 10%", tax: 0.10 },
  aur: { label: "Aur (XAU/RON)", color: "var(--color-red)", defaultRate: 9.1, note: "Fără venit pasiv", tax: 0.10 },
};

type AssetKey = keyof typeof ASSETS_CONFIG;

interface TooltipPayloadItem { name: string; value: number; color: string; }
interface TooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
  showInflation?: boolean;
}

const CustomTooltip = ({ active, payload, label, showInflation }: TooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-bg-card border border-border p-3 rounded-lg shadow-xl text-sm">
        <p className="font-bold mb-2 text-text">{label} {showInflation && <span className="text-gold text-xs ml-1">(Ajustat inflație)</span>}</p>
        {payload.map((p: TooltipPayloadItem, i: number) => (
          <p key={i} style={{ color: p.color }} className="flex justify-between gap-4">
            <span>{p.name}:</span>
            <span className="font-bold">{Math.round(p.value).toLocaleString("ro-RO")} RON</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function SimulatorContent() {
  const [initial, setInitial] = useState(10000);
  const [monthly, setMonthly] = useState(500);
  const [years, setYears] = useState(10);
  
  const [activeAssets, setActiveAssets] = useState<Record<AssetKey, boolean>>({
    bvb: true, fidelis: true, depozit: true, aur: true
  });
  
  const [rates, setRates] = useState<Record<AssetKey, number>>({
    bvb: ASSETS_CONFIG.bvb.defaultRate,
    fidelis: ASSETS_CONFIG.fidelis.defaultRate,
    depozit: ASSETS_CONFIG.depozit.defaultRate,
    aur: ASSETS_CONFIG.aur.defaultRate,
  });

  const [showInflation, setShowInflation] = useState(false);

  const toggleAsset = (key: AssetKey) => {
    setActiveAssets(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const results = useMemo(() => {
    const data = [];
    const totalInvested = initial + (monthly * 12 * years);
    const finalValues: Record<AssetKey, number> = { bvb: 0, fidelis: 0, depozit: 0, aur: 0 };
    
    // Calculate for each year
    for (let y = 0; y <= years; y++) {
      const yearData: Record<string, number | string> = { name: y === 0 ? "Start" : `An ${y}`, investit: initial + (monthly * 12 * y) };
      
      const inflationDiscount = showInflation ? Math.pow(1 + AVG_INFLATION, y) : 1;
      
      (Object.keys(ASSETS_CONFIG) as AssetKey[]).forEach(key => {
        if (!activeAssets[key]) return;
        
        const rate = rates[key] / 100;
        const tax = ASSETS_CONFIG[key].tax;
        const netRate = rate - (rate * tax);
        const monthlyRate = netRate / 12;
        
        let balance = initial;
        const months = y * 12;
        
        for (let m = 1; m <= months; m++) {
          balance = balance * (1 + monthlyRate) + monthly;
        }
        
        const finalBalance = balance / inflationDiscount;
        yearData[key] = Math.round(finalBalance);
        
        if (y === years) {
          finalValues[key] = finalBalance;
        }
      });
      
      if (showInflation) {
        yearData.investit = Math.round((yearData.investit as number) / inflationDiscount);
      }
      
      data.push(yearData);
    }
    
    return { data, totalInvested: showInflation ? totalInvested / Math.pow(1 + AVG_INFLATION, years) : totalInvested, finalValues };
  }, [initial, monthly, years, activeAssets, rates, showInflation]);

  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20 min-h-screen">
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
        <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
        <span>›</span>
        <Link href="/calculatoare" className="hover:text-accent transition-colors">Calculatoare</Link>
        <span>›</span>
        <span className="text-text-secondary">Simulator Investiții</span>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
        <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-accent bg-accent-dim border border-accent-border px-3 py-1.5 rounded-full mb-4">
          Date Istorice Reale · Actualizat 2026
        </span>
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,42px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-text mb-3">
          BVB vs Fidelis vs <span className="text-gold">depozit</span>. Cine câștigă?
        </h1>
        <p className="text-base text-text-secondary max-w-[600px] leading-[1.7]">
          Compară randamentul BVB (indice BET) cu depozite bancare, titluri de stat Fidelis și aur pe orice perioadă. Inflația românească inclusă — ca să vezi câștigul real.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8">
        {/* Sidebar Inputs */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="space-y-6">
          <div className="premium-card p-6 md:p-8">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">⚙️ Parametri simulare</h3>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                  <span>Sumă inițială (RON)</span>
                </div>
                <input type="number" value={initial} onChange={e => setInitial(Number(e.target.value))} className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-text focus:border-accent outline-none transition-colors" />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                  <span>Contribuție lunară (RON)</span>
                </div>
                <input type="number" value={monthly} onChange={e => setMonthly(Number(e.target.value))} className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-text focus:border-accent outline-none transition-colors" />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Perioadă</span>
                  <span className="tag tag-accent">{years} ani</span>
                </div>
                <input type="range" min="1" max="30" value={years} onChange={e => setYears(Number(e.target.value))} className="w-full accent-accent h-1.5 bg-border rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent cursor-pointer" />
              </div>
            </div>

            <hr className="border-border my-6" />

            <div className="text-xs font-bold tracking-wider uppercase text-text-muted mb-2">Active comparate</div>
            <div className="text-[11px] text-text-muted mb-4 leading-relaxed">
              Ratele sunt valori implicite orientative. <strong className="text-text">Modifică-le</strong> conform condițiilor actuale.
            </div>

            <div className="space-y-3 mb-6">
              {(Object.keys(ASSETS_CONFIG) as AssetKey[]).map(key => {
                const conf = ASSETS_CONFIG[key];
                return (
                  <div key={key} onClick={() => toggleAsset(key)} className={`p-3 border rounded-xl cursor-pointer transition-all flex items-center justify-between ${activeAssets[key] ? "bg-white/5 border-border" : "border-transparent opacity-50 hover:opacity-100"}`}>
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: conf.color }} />
                      <div>
                        <div className="text-sm font-bold">{conf.label}</div>
                        <div className="flex items-center gap-2 mt-1" onClick={e => e.stopPropagation()}>
                          <input type="number" step="0.1" value={rates[key]} onChange={e => setRates({ ...rates, [key]: Number(e.target.value) })} className="w-16 bg-bg border border-border rounded-md px-2 py-1 text-xs font-bold text-center outline-none focus:border-text" style={{ color: conf.color }} />
                          <span className="text-[10px] text-text-muted">% p.a.</span>
                        </div>
                      </div>
                    </div>
                    <div className={`w-8 h-4 rounded-full relative transition-colors ${activeAssets[key] ? "" : "bg-border"}`} style={{ backgroundColor: activeAssets[key] ? conf.color : undefined }}>
                      <div className={`absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform ${activeAssets[key] ? "translate-x-4" : ""}`} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div 
              onClick={() => setShowInflation(!showInflation)}
              className={`p-3 border rounded-xl cursor-pointer transition-all flex items-center justify-between ${showInflation ? "bg-gold-dim border-gold-border" : "bg-white/5 border-border"}`}
            >
              <span className={`text-sm font-bold ${showInflation ? "text-gold" : "text-text-muted"}`}>
                📉 Ajustează pentru inflație
              </span>
              <div className={`w-8 h-4 rounded-full relative transition-colors ${showInflation ? "bg-gold" : "bg-border"}`}>
                <div className={`absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform ${showInflation ? "translate-x-4" : ""}`} />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Results Area */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {(Object.keys(ASSETS_CONFIG) as AssetKey[]).map(key => {
              const conf = ASSETS_CONFIG[key];
              const isActive = activeAssets[key];
              const finalVal = results.finalValues[key];
              const isGain = finalVal > results.totalInvested;
              
              return (
                <div key={key} className={`premium-card p-4 transition-all duration-300 ${!isActive ? "opacity-30 grayscale" : ""}`} style={{ borderTopColor: isActive ? conf.color : 'var(--color-border)', borderTopWidth: 2 }}>
                  <div className="text-[10px] font-bold tracking-wider uppercase text-text-muted mb-1">{conf.label}</div>
                  <div className="font-[family-name:var(--font-display)] text-xl font-extrabold leading-none mb-2" style={{ color: conf.color }}>
                    {isActive ? Math.round(finalVal).toLocaleString("ro-RO") : "—"}
                  </div>
                  {isActive && (
                    <div className={`text-xs font-bold ${isGain ? "text-green" : "text-[var(--color-red)]"}`}>
                      {isGain ? "+" : ""}{Math.round(finalVal - results.totalInvested).toLocaleString("ro-RO")}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="premium-card p-6 md:p-8 h-[400px]">
            <h3 className="font-[family-name:var(--font-display)] font-bold mb-1">Evoluție comparativă</h3>
            <p className="text-xs text-text-muted mb-6">
              {showInflation 
                ? `Ajustat cu inflația medie istorică (4.6%). Reprezintă puterea de cumpărare reală.` 
                : `Valori nominale, fără ajustare la inflație.`}
            </p>
            <ResponsiveContainer width="100%" height="80%">
              <LineChart data={results.data} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--color-text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-text-muted)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} width={45} />
                <Tooltip content={<CustomTooltip showInflation={showInflation} />} />
                
                <Line type="stepAfter" dataKey="investit" name="Suma Investită" stroke="var(--color-text-muted)" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                
                {activeAssets.bvb && <Line type="monotone" dataKey="bvb" name={ASSETS_CONFIG.bvb.label} stroke={ASSETS_CONFIG.bvb.color} strokeWidth={3} dot={false} activeDot={{ r: 6 }} />}
                {activeAssets.fidelis && <Line type="monotone" dataKey="fidelis" name={ASSETS_CONFIG.fidelis.label} stroke={ASSETS_CONFIG.fidelis.color} strokeWidth={3} dot={false} activeDot={{ r: 6 }} />}
                {activeAssets.depozit && <Line type="monotone" dataKey="depozit" name={ASSETS_CONFIG.depozit.label} stroke={ASSETS_CONFIG.depozit.color} strokeWidth={3} dot={false} activeDot={{ r: 6 }} />}
                {activeAssets.aur && <Line type="monotone" dataKey="aur" name={ASSETS_CONFIG.aur.label} stroke={ASSETS_CONFIG.aur.color} strokeWidth={3} dot={false} activeDot={{ r: 6 }} />}
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="premium-card p-6 md:p-8">
            <h3 className="font-[family-name:var(--font-display)] font-bold mb-4">Analiză Detaliată ({years} ani)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="text-[10px] text-text-muted tracking-wider uppercase border-b border-border">
                    <th className="pb-3 font-bold">Activ / Investiție</th>
                    <th className="pb-3 font-bold text-right">Valoare Brută</th>
                    <th className="pb-3 font-bold text-right">Impozit</th>
                    <th className="pb-3 font-bold text-right">Valoare Netă</th>
                    <th className="pb-3 font-bold text-right">Multiplicator</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {(Object.keys(ASSETS_CONFIG) as AssetKey[]).filter(k => activeAssets[k]).sort((a, b) => results.finalValues[b] - results.finalValues[a]).map((key, i) => {
                    const conf = ASSETS_CONFIG[key];
                    const netVal = results.finalValues[key];
                    const multiplicator = (netVal / Math.max(results.totalInvested, 1)).toFixed(2);
                    const grossRate = rates[key] / 100;
                    
                    // Simple gross approximation for display
                    let grossVal = initial;
                    for (let m = 1; m <= years * 12; m++) grossVal = grossVal * (1 + grossRate/12) + monthly;
                    if (showInflation) grossVal /= Math.pow(1 + AVG_INFLATION, years);

                    return (
                      <tr key={key} className="hover:bg-white/5 transition-colors group">
                        <td className="py-4 flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: conf.color }} />
                          <span className="font-bold">{conf.label}</span>
                          {i === 0 && <span className="ml-2 text-[9px] font-bold tracking-widest uppercase text-accent bg-accent-dim/30 px-2 py-0.5 rounded border border-accent/20">Câștigător</span>}
                        </td>
                        <td className="py-4 text-right text-text-muted">{Math.round(grossVal).toLocaleString("ro-RO")}</td>
                        <td className="py-4 text-right text-[var(--color-red)]">-{Math.round(grossVal - netVal).toLocaleString("ro-RO")}</td>
                        <td className="py-4 text-right font-bold" style={{ color: conf.color }}>{Math.round(netVal).toLocaleString("ro-RO")}</td>
                        <td className="py-4 text-right font-bold text-text">{multiplicator}x</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-16 bg-gradient-to-br from-accent-dim/30 to-green-dim/10 border border-accent-border rounded-3xl p-8 md:p-12 text-center max-w-3xl mx-auto">
        <div className="text-3xl mb-4">🚀</div>
        <h3 className="text-xl md:text-2xl mb-3">Gata să investești la BVB?</h3>
        <p className="text-text-secondary mb-8 text-sm max-w-[400px] mx-auto">
          Compară comisioanele și condițiile celor mai buni brokeri pentru piața românească.
        </p>
        <Link href="/brokeri" className="inline-flex items-center justify-center px-8 py-4 bg-accent text-bg font-bold rounded-xl hover:opacity-90 transition-opacity text-sm btn-glow">
          Compară brokeri BVB →
        </Link>
      </motion.div>

      {/* ── "What If" Retrospective Calculator ── */}
      <WhatIfSection />
    </div>
  );
}

/* ═══════════════════════════════════════════
   "What If I Had Invested?" Section
   ═══════════════════════════════════════════ */

const WHATIF_STOCKS = [
  { ticker: "SNP", name: "OMV Petrom", prices: { "2020": 0.26, "2021": 0.32, "2022": 0.49, "2023": 0.53, "2024": 0.62, "2025": 0.71, "today": 0.71 } },
  { ticker: "TLV", name: "Banca Transilvania", prices: { "2020": 16.5, "2021": 21.0, "2022": 22.5, "2023": 24.8, "2024": 28.5, "2025": 31.2, "today": 31.2 } },
  { ticker: "H2O", name: "Hidroelectrica", prices: { "2023": 100.0, "2024": 132.0, "2025": 143.0, "today": 143.0 } },
  { ticker: "SNG", name: "Romgaz", prices: { "2020": 25.0, "2021": 30.5, "2022": 41.0, "2023": 46.5, "2024": 48.0, "2025": 49.2, "today": 49.2 } },
  { ticker: "BRD", name: "BRD-Groupe SG", prices: { "2020": 9.5, "2021": 12.0, "2022": 14.5, "2023": 16.0, "2024": 19.0, "2025": 21.8, "today": 21.8 } },
  { ticker: "SNN", name: "Nuclearelectrica", prices: { "2020": 15.0, "2021": 20.0, "2022": 38.0, "2023": 48.0, "2024": 54.0, "2025": 58.5, "today": 58.5 } },
];

function WhatIfSection() {
  const [ticker, setTicker] = useState("SNP");
  const [amount, setAmount] = useState(5000);
  const [year, setYear] = useState("2020");

  const stock = WHATIF_STOCKS.find((s) => s.ticker === ticker)!;
  const availableYears = Object.keys(stock.prices).filter((y) => y !== "today");
  const buyPrice = (stock.prices as Record<string, number>)[year];
  const todayPrice = stock.prices.today;

  const hasData = buyPrice != null;
  const shares = hasData ? amount / buyPrice : 0;
  const todayValue = shares * todayPrice;
  const profit = todayValue - amount;
  const pctReturn = hasData ? ((todayValue / amount - 1) * 100).toFixed(1) : "0";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-16"
    >
      <div className="text-center mb-8">
        <span className="inline-flex text-[11px] font-bold tracking-[0.12em] uppercase text-gold bg-gold-dim border border-gold-border px-3 py-1.5 rounded-full mb-4">
          Calculator Retrospectiv
        </span>
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(22px,3.5vw,36px)] font-extrabold tracking-[-0.02em] text-text">
          Dacă investeam <span className="text-gold">atunci</span>, ce aveam azi?
        </h2>
      </div>

      <div className="premium-card p-6 md:p-8 max-w-2xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {/* Stock picker */}
          <div>
            <label className="text-[11px] font-bold tracking-wider uppercase text-text-muted mb-1.5 block">Acțiune</label>
            <select
              value={ticker}
              onChange={(e) => {
                setTicker(e.target.value);
                const newStock = WHATIF_STOCKS.find((s) => s.ticker === e.target.value)!;
                const newYears = Object.keys(newStock.prices).filter((y) => y !== "today");
                if (!newYears.includes(year)) setYear(newYears[0]);
              }}
              className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-sm text-text cursor-pointer focus:border-accent outline-none appearance-none"
            >
              {WHATIF_STOCKS.map((s) => (
                <option key={s.ticker} value={s.ticker}>{s.ticker} — {s.name}</option>
              ))}
            </select>
          </div>

          {/* Amount */}
          <div>
            <label className="text-[11px] font-bold tracking-wider uppercase text-text-muted mb-1.5 block">Suma (RON)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-sm text-text focus:border-accent outline-none"
            />
          </div>

          {/* Year */}
          <div>
            <label className="text-[11px] font-bold tracking-wider uppercase text-text-muted mb-1.5 block">An investiție</label>
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-sm text-text cursor-pointer focus:border-accent outline-none appearance-none"
            >
              {availableYears.map((y) => (
                <option key={y} value={y}>Ianuarie {y}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Result */}
        {hasData ? (
          <div className={`rounded-xl p-6 text-center border ${profit >= 0 ? "bg-green-dim/20 border-green-border" : "bg-red-dim/20 border-[var(--color-red)]/20"}`}>
            <p className="text-sm text-text-secondary mb-2">
              Dacă investeai <strong className="text-text">{amount.toLocaleString("ro-RO")} RON</strong> în{" "}
              <strong className="text-accent">{stock.ticker}</strong> în ianuarie {year}:
            </p>
            <div className="font-[family-name:var(--font-display)] text-4xl font-extrabold mb-1" style={{ color: profit >= 0 ? "var(--color-green)" : "var(--color-red)" }}>
              {Math.round(todayValue).toLocaleString("ro-RO")} RON
            </div>
            <p className={`text-sm font-bold ${profit >= 0 ? "text-green" : "text-[var(--color-red)]"}`}>
              {profit >= 0 ? "+" : ""}{Math.round(profit).toLocaleString("ro-RO")} RON ({profit >= 0 ? "+" : ""}{pctReturn}%)
            </p>
            <p className="text-xs text-text-muted mt-3">
              Preț intrare: {buyPrice.toFixed(2)} RON · Preț azi: {todayPrice.toFixed(2)} RON · Acțiuni: {shares.toFixed(0)}
            </p>
          </div>
        ) : (
          <div className="rounded-xl p-6 text-center border border-border bg-bg-card">
            <p className="text-sm text-text-muted">Date indisponibile pentru {stock.ticker} în {year}.</p>
          </div>
        )}

        <p className="text-[10px] text-text-muted mt-4 text-center">
          Prețuri aproximative, fără dividende reinvestite. Nu constituie consultanță financiară.
        </p>
      </div>
    </motion.div>
  );
}

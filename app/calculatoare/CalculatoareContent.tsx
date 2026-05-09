"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { STOCKS, SECTOR_COLORS } from "@/lib/constants";
import { LineChart, Line, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

type TabId = "dividend" | "cagr" | "comparator" | "portofoliu";

interface CalcTooltipItem { name: string; value: number; color: string; }
interface CalcTooltipProps { active?: boolean; payload?: CalcTooltipItem[]; label?: string; }

const CustomTooltip = ({ active, payload, label }: CalcTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-bg-card border border-border p-3 rounded-lg shadow-xl text-sm">
        <p className="font-bold mb-1 text-text">{label}</p>
        {payload.map((p: CalcTooltipItem, i: number) => (
          <p key={i} style={{ color: p.color }}>
            {p.name}: {p.value.toLocaleString("ro-RO")} RON
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function CalculatoareContent() {
  const [activeTab, setActiveTab] = useState<TabId>("dividend");

  // Dividend State
  const [divSuma, setDivSuma] = useState(10000);
  const [divYield, setDivYield] = useState(6.5);
  const [divTax, setDivTax] = useState(0.08);
  const [divAni, setDivAni] = useState(10);

  // CAGR State
  const [cagrMode, setCagrMode] = useState<"growth" | "dca" | "target">("growth");
  const [cagrInit, setCagrInit] = useState(5000);
  const [cagrLunar, setCagrLunar] = useState(500);
  const [cagrTarget, setCagrTarget] = useState(200000);
  const [cagrRate, setCagrRate] = useState(9);
  const [cagrAni, setCagrAni] = useState(20);
  const [cagrDiv, setCagrDiv] = useState(0.065);

  // Comparator State
  const [compA, setCompA] = useState("SNP");
  const [compB, setCompB] = useState("TLV");

  // Portofoliu State
  const [portStocks, setPortStocks] = useState<string[]>(["SNP", "TLV", "H2O"]);
  const [portAllocs, setPortAllocs] = useState<Record<string, number>>({ SNP: 1000, TLV: 1000, H2O: 1000 });

  // --- Calculations ---
  // Dividend Calc
  const divCalc = useMemo(() => {
    const yld = divYield / 100;
    const divAnualNet = divSuma * yld * (1 - divTax);
    let cur = divSuma;
    let totalDiv = 0;
    const data = [];
    for (let y = 0; y <= divAni; y++) {
      data.push({ name: y === 0 ? "Azi" : `An ${y}`, portofoliu: Math.round(cur), investit: Math.round(divSuma) });
      if (y < divAni) {
        const d = cur * yld * (1 - divTax);
        totalDiv += d;
        cur += d;
      }
    }
    return { divAnualNet, cur, totalDiv, data };
  }, [divSuma, divYield, divTax, divAni]);

  // CAGR Calc
  const cagrCalc = useMemo(() => {
    const totalRate = (cagrRate / 100) + cagrDiv;
    const data = [];
    if (cagrMode === "target") {
      const needed = cagrTarget / Math.pow(1 + totalRate, cagrAni);
      const neededM = totalRate > 0 ? cagrTarget / (((Math.pow(1 + totalRate / 12, cagrAni * 12) - 1) / (totalRate / 12))) : cagrTarget / (cagrAni * 12);
      return { needed, neededM, target: cagrTarget, totalRate, data: [] };
    } else if (cagrMode === "dca") {
      let val = cagrInit;
      let inv = cagrInit;
      data.push({ name: "Azi", portofoliu: Math.round(val), investit: Math.round(inv) });
      for (let y = 1; y <= cagrAni; y++) {
        for (let m = 0; m < 12; m++) {
          val = val * (1 + totalRate / 12) + cagrLunar;
          inv += cagrLunar;
        }
        data.push({ name: `An ${y}`, portofoliu: Math.round(val), investit: Math.round(inv) });
      }
      return { val, inv, data, totalRate };
    } else {
      let v = cagrInit;
      data.push({ name: "Azi", portofoliu: Math.round(v), investit: Math.round(cagrInit) });
      for (let yy = 1; yy <= cagrAni; yy++) {
        v *= (1 + totalRate);
        data.push({ name: `An ${yy}`, portofoliu: Math.round(v), investit: Math.round(cagrInit) });
      }
      return { val: v, inv: cagrInit, data, totalRate };
    }
  }, [cagrMode, cagrInit, cagrLunar, cagrTarget, cagrRate, cagrAni, cagrDiv]);

  // Portofoliu Calc
  const portCalc = useMemo(() => {
    const total = portStocks.reduce((sum, tk) => sum + (portAllocs[tk] || 0), 0);
    if (total === 0 || portStocks.length < 2) return null;
    
    const allocs = portStocks.map(tk => {
      const stock = STOCKS.find(s => s.ticker === tk);
      const val = portAllocs[tk] || 0;
      return { tk, val, pct: (val / total) * 100, stock };
    }).filter(a => a.stock);

    const sectors: Record<string, number> = {};
    allocs.forEach(a => {
      if (a.stock) {
        sectors[a.stock.sector] = (sectors[a.stock.sector] || 0) + a.pct;
      }
    });

    const wDiv = allocs.reduce((s, a) => s + (a.stock!.div * a.pct), 0) / 100;
    const wPE = allocs.reduce((s, a) => s + (a.stock!.pe * a.pct), 0) / 100;
    const annDiv = total * (wDiv / 100) * 0.92; // 8% tax assumed
    
    const nS = allocs.length;
    const nSec = Object.keys(sectors).length;
    const maxP = Math.max(...allocs.map(a => a.pct));
    
    // Diversification score 0-100
    const ds = Math.round(
      (nS >= 5 ? 30 : nS >= 3 ? 20 : 10) +
      (nSec >= 4 ? 30 : nSec >= 2 ? 20 : 5) +
      ((1 - maxP / 100) * 40)
    );
    
    const dlbl = ds >= 70 ? "Bine diversificat" : ds >= 50 ? "Mediu diversificat" : "Concentrat";
    const dcol = ds >= 70 ? "var(--color-green)" : ds >= 50 ? "var(--color-gold)" : "var(--color-red)";

    return { total, allocs, sectors, wDiv, wPE, annDiv, ds, dlbl, dcol, nS, nSec };
  }, [portStocks, portAllocs]);

  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20 min-h-screen">
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6">
        <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
        <span>›</span>
        <span className="text-text-secondary">Calculatoare</span>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
        <span className="tag tag-accent mb-4">Gratuit — niciun cont necesar</span>
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,42px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-text mb-3">
          Calculează înainte să <span className="gradient-text">cumperi.</span>
        </h1>
        <p className="text-base text-text-secondary max-w-[600px] leading-[1.7]">
          Patru unelte interactive care te ajută să iei decizii mai bune — calculează dividende, simulează creșterea portofoliului, compară acțiuni și optimizează diversificarea.
        </p>
      </motion.div>

      {/* Tabs */}
      <div className="flex overflow-x-auto gap-2 bg-bg-card border border-border p-1.5 rounded-2xl mb-8 no-scrollbar">
        {[
          { id: "dividend", label: "Calculator Dividend" },
          { id: "cagr", label: "CAGR & DCA" },
          { id: "comparator", label: "Compară Acțiuni" },
          { id: "portofoliu", label: "Simulator Portofoliu" }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as TabId)}
            className={`px-4 py-2 text-sm font-bold rounded-xl whitespace-nowrap transition-all ${
              activeTab === tab.id 
                ? "bg-accent text-bg shadow-[0_0_12px_rgba(0,212,255,0.3)]" 
                : "text-text-secondary hover:text-text hover:bg-white/5"
            }`}
          >
            {tab.label}
          </button>
        ))}
        <Link 
          href="/simulator-investitii"
          className="px-4 py-2 text-sm font-bold rounded-xl whitespace-nowrap text-text-secondary hover:text-text hover:bg-white/5 flex items-center gap-1.5"
        >
          📊 BVB vs Alternative <span className="text-accent ml-1">→</span>
        </Link>
      </div>

      {/* Content */}
      <div className="min-h-[600px]">
        <AnimatePresence mode="wait">
          {activeTab === "dividend" && (
            <motion.div key="div" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8">
              <div className="premium-card p-6 md:p-8 space-y-6 self-start">
                <h3 className="text-lg mb-6">Calculator Dividend</h3>
                
                <div>
                  <div className="flex justify-between text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                    <span>Suma investită (RON)</span>
                  </div>
                  <input type="number" value={divSuma} onChange={e => setDivSuma(Number(e.target.value))} className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-text focus:border-accent outline-none transition-colors" />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Randament dividend</span>
                    <span className="tag tag-accent">{divYield}%/an</span>
                  </div>
                  <input type="range" min="0" max="15" step="0.1" value={divYield} onChange={e => setDivYield(Number(e.target.value))} className="w-full accent-accent h-1.5 bg-border rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent cursor-pointer" />
                  <p className="text-[11px] text-text-muted mt-2">Ex: TGN ~9.8% · TEL ~9.1% · SNP ~7.1%</p>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                    <span>Impozit dividend</span>
                  </div>
                  <select value={divTax} onChange={e => setDivTax(Number(e.target.value))} className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-text focus:border-accent outline-none transition-colors appearance-none">
                    <option value={0.08}>8% — Dividende BVB (2026)</option>
                    <option value={0}>0% — Fidelis / Tezaur</option>
                    <option value={0.16}>16% — Internațional</option>
                  </select>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Ani de reinvestire (DRIP)</span>
                    <span className="tag tag-accent">{divAni} ani</span>
                  </div>
                  <input type="range" min="1" max="40" value={divAni} onChange={e => setDivAni(Number(e.target.value))} className="w-full accent-accent h-1.5 bg-border rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent cursor-pointer" />
                </div>
              </div>

              <div className="premium-card p-6 md:p-8 flex flex-col">
                <div className="mb-8">
                  <div className="font-[family-name:var(--font-display)] text-[clamp(32px,4vw,48px)] font-extrabold leading-none gradient-text mb-2">
                    {Math.round(divCalc.divAnualNet).toLocaleString("ro-RO")} RON
                  </div>
                  <div className="text-sm text-text-muted">venit anual net din dividende</div>
                </div>

                <div className="space-y-4 mb-8 flex-1">
                  <div className="flex justify-between items-center p-4 rounded-xl border border-border bg-white/5">
                    <span className="text-sm text-text-secondary">Lunar net</span>
                    <span className="font-bold text-accent">{Math.round(divCalc.divAnualNet / 12).toLocaleString("ro-RO")} RON</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl border border-border">
                      <div className="text-xs text-text-muted mb-1">Portofoliu după {divAni} ani</div>
                      <div className="font-bold text-green">{Math.round(divCalc.cur).toLocaleString("ro-RO")} RON</div>
                    </div>
                    <div className="p-4 rounded-xl border border-border">
                      <div className="text-xs text-text-muted mb-1">Total dividende</div>
                      <div className="font-bold text-gold">{Math.round(divCalc.totalDiv).toLocaleString("ro-RO")} RON</div>
                    </div>
                    <div className="p-4 rounded-xl border border-border">
                      <div className="text-xs text-text-muted mb-1">Multiplicator</div>
                      <div className="font-bold text-accent">{(divCalc.cur / Math.max(divSuma, 1)).toFixed(2)}x</div>
                    </div>
                  </div>
                </div>

                <div className="h-[260px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={divCalc.data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <XAxis dataKey="name" stroke="var(--color-text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                      <YAxis stroke="var(--color-text-muted)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v.toLocaleString()}`} width={65} />
                      <RechartsTooltip content={<CustomTooltip />} />
                      <Line type="monotone" dataKey="portofoliu" name="Portofoliu" stroke="var(--color-accent)" strokeWidth={3} dot={false} activeDot={{ r: 6, fill: "var(--color-accent)" }} />
                      <Line type="stepAfter" dataKey="investit" name="Investit" stroke="var(--color-text-muted)" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "cagr" && (
            <motion.div key="cagr" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8">
              <div className="premium-card p-6 md:p-8 space-y-6 self-start">
                <h3 className="text-lg mb-6">Calculator CAGR & DCA</h3>

                <div>
                  <div className="flex justify-between text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                    <span>Mod calcul</span>
                  </div>
                  <select value={cagrMode} onChange={e => setCagrMode(e.target.value as "growth" | "dca" | "target")} className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-text focus:border-accent outline-none transition-colors appearance-none">
                    <option value="growth">Creștere investiție inițială</option>
                    <option value="dca">DCA — Contribuții lunare</option>
                    <option value="target">Câți bani investesc ca să ajung la X?</option>
                  </select>
                </div>

                {cagrMode !== "target" && (
                  <div>
                    <div className="flex justify-between text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                      <span>Investiție inițială (RON)</span>
                    </div>
                    <input type="number" value={cagrInit} onChange={e => setCagrInit(Number(e.target.value))} className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-text focus:border-accent outline-none transition-colors" />
                  </div>
                )}

                {cagrMode === "dca" && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
                    <div className="flex justify-between text-xs font-bold text-text-muted uppercase tracking-wider mb-2 mt-2">
                      <span>Contribuție lunară (RON)</span>
                    </div>
                    <input type="number" value={cagrLunar} onChange={e => setCagrLunar(Number(e.target.value))} className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-text focus:border-accent outline-none transition-colors" />
                  </motion.div>
                )}

                {cagrMode === "target" && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
                    <div className="flex justify-between text-xs font-bold text-text-muted uppercase tracking-wider mb-2 mt-2">
                      <span>Suma țintă (RON)</span>
                    </div>
                    <input type="number" value={cagrTarget} onChange={e => setCagrTarget(Number(e.target.value))} className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-text focus:border-accent outline-none transition-colors" />
                  </motion.div>
                )}

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Randament anual</span>
                    <span className="tag tag-accent">{cagrRate}%</span>
                  </div>
                  <input type="range" min="1" max="22" step="0.5" value={cagrRate} onChange={e => setCagrRate(Number(e.target.value))} className="w-full accent-accent h-1.5 bg-border rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent cursor-pointer" />
                  <p className="text-[11px] text-text-muted mt-2">BET index ~10%/an · SNP ~12%</p>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Orizont (ani)</span>
                    <span className="tag tag-accent">{cagrAni} ani</span>
                  </div>
                  <input type="range" min="1" max="40" value={cagrAni} onChange={e => setCagrAni(Number(e.target.value))} className="w-full accent-accent h-1.5 bg-border rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent cursor-pointer" />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                    <span>Include reinvestire dividende?</span>
                  </div>
                  <select value={cagrDiv} onChange={e => setCagrDiv(Number(e.target.value))} className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-text focus:border-accent outline-none transition-colors appearance-none">
                    <option value={0.065}>Da — +6.5%/an dividend BVB</option>
                    <option value={0}>Nu — doar apreciere preț</option>
                  </select>
                </div>
              </div>

              <div className="premium-card p-6 md:p-8 flex flex-col">
                {cagrMode === "target" ? (
                  <>
                    <div className="mb-8">
                      <div className="font-[family-name:var(--font-display)] text-[clamp(24px,4vw,36px)] font-extrabold text-gold leading-none">
                        {Math.round(cagrCalc.needed || 0).toLocaleString("ro-RO")} RON
                      </div>
                      <div className="text-sm text-text-muted">investiție inițială necesară azi</div>
                    </div>
                    <div className="space-y-4 mb-8">
                      <div className="flex justify-between items-center p-4 rounded-xl border border-border bg-white/5">
                        <span className="text-sm text-text-secondary">SAU — contribuție lunară</span>
                        <span className="font-bold text-accent">{Math.round(cagrCalc.neededM || 0).toLocaleString("ro-RO")} RON/lună</span>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl border border-border">
                          <div className="text-xs text-text-muted mb-1">Suma țintă</div>
                          <div className="font-bold text-green">{cagrTarget.toLocaleString("ro-RO")} RON</div>
                        </div>
                        <div className="p-4 rounded-xl border border-border">
                          <div className="text-xs text-text-muted mb-1">Randament total calculat</div>
                          <div className="font-bold text-gold">{(cagrCalc.totalRate * 100).toFixed(1)}%/an</div>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="mb-8">
                      <div className="font-[family-name:var(--font-display)] text-[clamp(32px,4vw,48px)] font-extrabold leading-none gradient-text mb-2 text-green">
                        {Math.round(cagrCalc.val || 0).toLocaleString("ro-RO")} RON
                      </div>
                      <div className="text-sm text-text-muted">valoare estimată după {cagrAni} ani</div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                      <div className="p-4 rounded-xl border border-border">
                        <div className="text-xs text-text-muted mb-1">Total investit</div>
                        <div className="font-bold text-text">{(cagrCalc.inv || 0).toLocaleString("ro-RO")} RON</div>
                      </div>
                      <div className="p-4 rounded-xl border border-border">
                        <div className="text-xs text-text-muted mb-1">Câștig dobândă compusă</div>
                        <div className="font-bold text-green">{Math.round((cagrCalc.val || 0) - (cagrCalc.inv || 0)).toLocaleString("ro-RO")} RON</div>
                      </div>
                      <div className="p-4 rounded-xl border border-border">
                        <div className="text-xs text-text-muted mb-1">Multiplicator</div>
                        <div className="font-bold text-gold">{((cagrCalc.val || 0) / Math.max(cagrCalc.inv || 1, 1)).toFixed(2)}x</div>
                      </div>
                    </div>
                    <div className="h-[260px] w-full mt-auto">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={cagrCalc.data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                          <XAxis dataKey="name" stroke="var(--color-text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                          <YAxis stroke="var(--color-text-muted)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v.toLocaleString()}`} width={65} />
                          <RechartsTooltip content={<CustomTooltip />} />
                          <Line type="monotone" dataKey="portofoliu" name="Portofoliu" stroke="var(--color-green)" strokeWidth={3} dot={false} activeDot={{ r: 6, fill: "var(--color-green)" }} />
                          <Line type="stepAfter" dataKey="investit" name="Investit" stroke="var(--color-text-muted)" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === "comparator" && (
            <motion.div key="comparator" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="grid grid-cols-1 lg:grid-cols-[350px_1fr] gap-8">
              <div className="premium-card p-6 md:p-8 space-y-6 self-start">
                <h3 className="text-lg mb-6">Comparator Acțiuni</h3>
                <div>
                  <div className="flex justify-between text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                    <span>Acțiunea #1</span>
                  </div>
                  <select value={compA} onChange={e => setCompA(e.target.value)} className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-text focus:border-accent outline-none transition-colors appearance-none">
                    {STOCKS.map(s => <option key={s.ticker} value={s.ticker}>{s.ticker} — {s.name}</option>)}
                  </select>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                    <span>Acțiunea #2</span>
                  </div>
                  <select value={compB} onChange={e => setCompB(e.target.value)} className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-text focus:border-accent outline-none transition-colors appearance-none">
                    {STOCKS.map(s => <option key={s.ticker} value={s.ticker}>{s.ticker} — {s.name}</option>)}
                  </select>
                </div>
                <div className="p-4 bg-white/5 border border-border rounded-xl text-[13px] text-text-muted leading-relaxed">
                  Date orientative bazate pe ultimele raportări disponibile. Prețuri live pe paginile individuale ale acțiunilor.
                </div>
              </div>

              <div className="premium-card p-6 md:p-8">
                {compA === compB ? (
                  <div className="h-full flex items-center justify-center text-text-muted">
                    Selectează două acțiuni diferite pentru a le compara.
                  </div>
                ) : (() => {
                  const s1 = STOCKS.find(s => s.ticker === compA)!;
                  const s2 = STOCKS.find(s => s.ticker === compB)!;
                  
                  let win1 = 0; let win2 = 0;
                  
                  interface ComparatorMetric {
                    name: string; val1: number | string; val2: number | string;
                    fmt: (v: number | string) => string;
                    winCheck: (v1: number | string, v2: number | string) => number;
                  }
                  const metrics: ComparatorMetric[] = [
                    { name: "Div. Yield", val1: s1.div, val2: s2.div, fmt: (v) => `${v}%`, winCheck: (v1, v2) => Number(v1) > Number(v2) ? 1 : Number(v2) > Number(v1) ? 2 : 0 },
                    { name: "P/E", val1: s1.pe, val2: s2.pe, fmt: (v) => `${v}x`, winCheck: (v1, v2) => Number(v1) < Number(v2) ? 1 : Number(v2) < Number(v1) ? 2 : 0 },
                    { name: "P/B", val1: s1.pb, val2: s2.pb, fmt: (v) => `${v}x`, winCheck: (v1, v2) => Number(v1) < Number(v2) ? 1 : Number(v2) < Number(v1) ? 2 : 0 },
                    { name: "ROE (%)", val1: s1.roe, val2: s2.roe, fmt: (v) => `${v}%`, winCheck: (v1, v2) => Number(v1) > Number(v2) ? 1 : Number(v2) > Number(v1) ? 2 : 0 },
                    { name: "Cap. (mld RON)", val1: s1.cap, val2: s2.cap, fmt: (v) => String(v), winCheck: () => 0 },
                    { name: "Sector", val1: s1.sector, val2: s2.sector, fmt: (v) => String(v), winCheck: () => 0 },
                  ];

                  metrics.forEach(m => {
                    const winner = m.winCheck(m.val1, m.val2);
                    if (winner === 1) win1++;
                    if (winner === 2) win2++;
                  });

                  return (
                    <div>
                      <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="bg-bg border border-border p-6 rounded-2xl text-center relative overflow-hidden">
                          {win1 >= win2 && <div className="absolute top-0 left-0 right-0 h-1 bg-accent"></div>}
                          <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-accent mb-1">{s1.ticker}</div>
                          <div className="text-sm text-text-muted mb-3">{s1.name}</div>
                          <div className="text-lg font-bold">{s1.price} RON</div>
                        </div>
                        <div className="bg-bg border border-border p-6 rounded-2xl text-center relative overflow-hidden">
                          {win2 > win1 && <div className="absolute top-0 left-0 right-0 h-1 bg-accent"></div>}
                          <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-accent mb-1">{s2.ticker}</div>
                          <div className="text-sm text-text-muted mb-3">{s2.name}</div>
                          <div className="text-lg font-bold">{s2.price} RON</div>
                        </div>
                      </div>

                      <div className="space-y-0 border border-border rounded-xl overflow-hidden">
                        {metrics.map((m, i) => {
                          const winner = m.winCheck(m.val1, m.val2);
                          return (
                            <div key={i} className="grid grid-cols-[1fr_100px_1fr] items-center border-b border-border last:border-b-0">
                              <div className={`p-3 text-center text-sm ${winner === 1 ? 'font-bold text-green bg-green-dim/10' : 'text-text-secondary'}`}>
                                {m.fmt(m.val1)}
                              </div>
                              <div className="p-3 text-center text-[10px] font-bold text-text-muted uppercase tracking-widest bg-bg/50">
                                {m.name}
                              </div>
                              <div className={`p-3 text-center text-sm ${winner === 2 ? 'font-bold text-green bg-green-dim/10' : 'text-text-secondary'}`}>
                                {m.fmt(m.val2)}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-8 flex gap-4">
                        <Link href={`/actiune/${compA.toLowerCase()}`} className="flex-1 text-center py-3 border border-border rounded-xl text-sm font-bold text-text hover:border-accent-border transition-colors">
                          Analiză {compA} →
                        </Link>
                        <Link href={`/actiune/${compB.toLowerCase()}`} className="flex-1 text-center py-3 border border-border rounded-xl text-sm font-bold text-text hover:border-accent-border transition-colors">
                          Analiză {compB} →
                        </Link>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </motion.div>
          )}

          {activeTab === "portofoliu" && (
            <motion.div key="portofoliu" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-8">
              <div className="premium-card p-6 md:p-8 space-y-6 self-start">
                <h3 className="text-lg mb-4">Simulator Portofoliu</h3>
                <p className="text-sm text-text-secondary mb-6">
                  Alege acțiunile, introdu suma investită în fiecare și analizează diversificarea.
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {STOCKS.map(s => (
                    <button
                      key={s.ticker}
                      onClick={() => {
                        if (portStocks.includes(s.ticker)) {
                          setPortStocks(portStocks.filter(tk => tk !== s.ticker));
                        } else {
                          setPortStocks([...portStocks, s.ticker]);
                          setPortAllocs({ ...portAllocs, [s.ticker]: 1000 });
                        }
                      }}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-bold font-[family-name:var(--font-display)] border transition-colors ${
                        portStocks.includes(s.ticker)
                          ? "bg-accent-dim border-accent text-accent"
                          : "bg-bg border-border text-text-muted hover:border-text-secondary hover:text-text"
                      }`}
                    >
                      {s.ticker}
                    </button>
                  ))}
                </div>

                {portStocks.length > 0 && (
                  <div className="space-y-3 bg-bg p-4 rounded-xl border border-border">
                    {portStocks.map(tk => (
                      <div key={tk} className="flex items-center gap-3">
                        <span className="font-bold text-accent w-12 text-sm">{tk}</span>
                        <input
                          type="number"
                          value={portAllocs[tk] || ""}
                          onChange={e => setPortAllocs({ ...portAllocs, [tk]: Number(e.target.value) })}
                          className="flex-1 bg-bg-card border border-border rounded-lg px-3 py-2 text-sm text-text focus:border-accent outline-none"
                          placeholder="Suma (RON)"
                        />
                        <span className="w-12 text-right text-xs font-bold text-text-muted">
                          {portCalc?.total ? Math.round((portAllocs[tk] || 0) / portCalc.total * 100) : 0}%
                        </span>
                      </div>
                    ))}
                    <div className="pt-3 border-t border-border flex justify-between items-center mt-2">
                      <span className="text-sm text-text-muted">Total Portofoliu</span>
                      <span className="font-bold text-lg text-accent">{portCalc?.total.toLocaleString("ro-RO") || 0} RON</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="premium-card p-6 md:p-8 flex flex-col">
                {!portCalc ? (
                  <div className="h-full flex items-center justify-center text-text-muted">
                    Selectează minimum 2 acțiuni și introdu sumele pentru a vedea analiza.
                  </div>
                ) : (
                  <>
                    <div className="flex justify-between items-start mb-8 flex-wrap gap-4">
                      <div>
                        <div className="font-[family-name:var(--font-display)] text-[clamp(28px,3vw,40px)] font-extrabold leading-none text-text mb-2">
                          {portCalc.total.toLocaleString("ro-RO")} RON
                        </div>
                        <div className="text-sm text-text-muted">valoare totală</div>
                      </div>
                      <div className="text-right">
                        <div className="font-[family-name:var(--font-display)] text-2xl font-extrabold" style={{ color: portCalc.dcol }}>
                          Scor: {portCalc.ds}/100
                        </div>
                        <div className="text-xs font-bold uppercase tracking-wider" style={{ color: portCalc.dcol }}>
                          {portCalc.dlbl}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                      <div className="p-4 rounded-xl border border-border bg-white/5">
                        <div className="text-xs text-text-muted mb-1">Dividend anual estimat</div>
                        <div className="font-bold text-green text-lg">{Math.round(portCalc.annDiv).toLocaleString("ro-RO")} RON</div>
                      </div>
                      <div className="p-4 rounded-xl border border-border">
                        <div className="text-xs text-text-muted mb-1">Randament div. ponderat</div>
                        <div className="font-bold text-gold text-lg">{portCalc.wDiv.toFixed(1)}%</div>
                      </div>
                      <div className="p-4 rounded-xl border border-border">
                        <div className="text-xs text-text-muted mb-1">P/E ponderat</div>
                        <div className="font-bold text-text text-lg">{portCalc.wPE.toFixed(1)}x</div>
                      </div>
                      <div className="p-4 rounded-xl border border-border">
                        <div className="text-xs text-text-muted mb-1">Acțiuni / Sectoare</div>
                        <div className="font-bold text-text text-lg">{portCalc.nS} / {portCalc.nSec}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-[1fr_200px] gap-8 items-center mt-auto">
                      <div>
                        <div className="text-xs font-bold text-text-muted uppercase tracking-wider mb-4">Alocare Sectoare</div>
                        <div className="space-y-3">
                          {Object.entries(portCalc.sectors).sort((a, b) => b[1] - a[1]).map(([sec, pct]) => (
                            <div key={sec} className="flex items-center gap-3 text-[11px]">
                              <span className="w-20 text-text-secondary truncate">{sec}</span>
                              <div className="flex-1 h-1.5 bg-border rounded-full overflow-hidden">
                                <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: SECTOR_COLORS[sec] || "#888" }} />
                              </div>
                              <span className="w-10 text-right font-bold">{Math.round(pct)}%</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="h-[180px] w-[180px] mx-auto">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={portCalc.allocs}
                              dataKey="pct"
                              nameKey="tk"
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={80}
                              stroke="var(--color-bg-card)"
                              strokeWidth={2}
                            >
                              {portCalc.allocs.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={`hsl(${(index * 45 + 180) % 360}, 70%, 55%)`} />
                              ))}
                            </Pie>
                            <RechartsTooltip formatter={(val) => `${Number(val ?? 0).toFixed(1)}%`} contentStyle={{ backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)', borderRadius: '8px', fontSize: '12px' }} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* CTA Bottom */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-16 bg-gradient-to-br from-accent-dim/30 to-green-dim/10 border border-accent-border rounded-3xl p-8 md:p-12 text-center max-w-3xl mx-auto">
        <h3 className="text-xl md:text-2xl mb-3">Pune planul în aplicare</h3>
        <p className="text-text-secondary mb-8 text-sm max-w-[400px] mx-auto">
          Accesează XTB cu 0% comision pe BVB și investește exact ce ai calculat în simulatoarele de mai sus.
        </p>
        <Link href="/go/xtb" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center justify-center px-8 py-4 bg-accent text-bg font-bold rounded-xl hover:opacity-90 transition-opacity text-sm">
          Vezi platforma XTB →
        </Link>
        <p className="text-[11px] text-text-muted mt-6">Nu constituie consultanță financiară. Investițiile implică riscuri.</p>
      </motion.div>
    </div>
  );
}

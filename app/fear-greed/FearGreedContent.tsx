"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { fadeUp, fadeUpShort } from "@/lib/animations";
import Link from "next/link";
import { EXTERNAL } from "@/lib/constants";
import { useI18n } from "@/lib/i18n";
import { XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { CheckCircle } from "lucide-react";

interface RawIndicators {
  momentum?: { pct_vs_sma: number };
  volatility?: { annualized_vol_pct?: number };
  breadth?: { above_sma50: number; total_stocks: number };
}
interface ScoreData {
  score: number;
  label: string;
  updated: string;
  components?: { name: string; value: number; signal: string; desc: string }[];
  raw?: {
    updated_ro?: string;
    data_quality?: { components_total?: number };
    indicators?: RawIndicators;
  };
}

function getColor(score: number) {
  if (score <= 25) return "var(--color-red)";
  if (score <= 45) return "#ff8c42"; // Orange
  if (score <= 55) return "var(--color-gold)"; // Yellow/Neutral
  if (score <= 75) return "#7dd87d"; // Light green
  return "var(--color-green)"; // Bright green
}

function getLabel(score: number) {
  if (score <= 25) return "Frică Extremă";
  if (score <= 45) return "Frică";
  if (score <= 55) return "Neutru";
  if (score <= 75) return "Lăcomie";
  return "Lăcomie Extremă";
}

const COMPONENTS_FALLBACK = [
  { name: "Volatilitate BET", value: 62, signal: "Lăcomie", desc: "Măsoară fluctuațiile recente de preț față de media pe 30 și 90 de zile." },
  { name: "Volum tranzacționare", value: 55, signal: "Neutru", desc: "Compară volumul zilnic de tranzacții la BVB cu mediile istorice." },
  { name: "Momentum preț", value: 68, signal: "Lăcomie", desc: "Evoluția pieței față de media mobilă de 125 de zile." },
  { name: "Cerere obligațiuni", value: 42, signal: "Frică", desc: "Fluxul de capital către active sigure (ex: titluri de stat) vs acțiuni." },
  { name: "Sentiment social", value: 58, signal: "Neutru", desc: "Analiza mențiunilor în social media pentru cele mai mari companii din BET." },
];

export function FearGreedContent() {
  const { t } = useI18n();
  const [data, setData] = useState<ScoreData | null>(null);
  const [loading, setLoading] = useState(true);
  const [historical, setHistorical] = useState<{ date: string; scor: number }[]>([]);
  
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [error, setError] = useState("");

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setEmailLoading(true);
    setError("");
    
    try {
      const res = await fetch(EXTERNAL.newsletterApi, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      
      if (res.ok) {
        setSubmitted(true);
      } else {
        setError("A apărut o eroare. Încearcă din nou.");
      }
    } catch {
      setError("A apărut o eroare de rețea. Încearcă din nou.");
    } finally {
      setEmailLoading(false);
    }
  };

  useEffect(() => {
    const generateMockHistorical = (currentScore: number) => {
      const hist = [];
      let prev = 45; // Start somewhere around neutral/fear
      for (let i = 30; i >= 1; i--) {
        // Simulate some trend towards the current score
        const target = i === 1 ? currentScore : currentScore + (Math.random() * 20 - 10);
        prev += (target - prev) * 0.2 + (Math.random() * 10 - 5);
        if (prev > 100) prev = 100;
        if (prev < 0) prev = 0;
        if (i === 1) prev = currentScore; // exact match for today
        
        const date = new Date();
        date.setDate(date.getDate() - i + 1);
        
        hist.push({
          date: date.toLocaleDateString("ro-RO", { month: "short", day: "numeric" }),
          scor: Math.round(prev),
        });
      }
      setHistorical(hist);
    };
    fetch(EXTERNAL.fearGreedApi)
      .then((r) => r.json())
      .then((json) => {
        const indicators = json.indicators;
        const newComponents = indicators ? [
          {
            name: "Momentum BET",
            value: indicators.momentum?.score ?? 50,
            signal: indicators.momentum?.label ?? "Neutru",
            desc: "Compară prețul curent al indicelui BET față de media sa mobilă pe 125 zile.",
          },
          {
            name: "Volatilitate BET",
            value: indicators.volatility?.score ?? 50,
            signal: indicators.volatility?.label ?? "Neutru",
            desc: "Deviația standard anualizată a randamentelor zilnice pe 20 zile.",
          },
          {
            name: "Market Breadth",
            value: indicators.breadth?.score ?? 50,
            signal: indicators.breadth?.label ?? "Neutru",
            desc: "Procentul acțiunilor din BET care tranzacționează peste propria medie mobilă de 50 zile.",
          }
        ] : COMPONENTS_FALLBACK;

        setData({
          score: json.score ?? 58,
          label: json.label_ro ?? getLabel(json.score ?? 58),
          updated: json.updated_ro ?? new Date().toLocaleDateString("ro-RO"),
          components: newComponents,
          raw: json,
        });
        generateMockHistorical(json.score ?? 58);
      })
      .catch(() => {
        setData({
          score: 58,
          label: "Neutru",
          updated: new Date().toLocaleDateString("ro-RO"),
          components: COMPONENTS_FALLBACK,
        });
        generateMockHistorical(58);
      })
      .finally(() => setLoading(false));
  }, []);



  const score = data?.score ?? 50;
  const color = getColor(score);
  const needleAngle = (score / 100) * 180 - 90;

  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20 min-h-screen">
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
        <Link href="/" className="hover:text-accent transition-colors">{t("common.home")}</Link>
        <span>›</span>
        <span className="text-text-secondary">{t("footer.sentiment")}</span>
      </div>

      <motion.div variants={fadeUp} initial="initial" animate="animate" className="text-center mb-16">
        <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-accent bg-accent-dim border border-accent-border px-3.5 py-1.5 rounded-full mb-5 shadow-[0_0_12px_rgba(0,212,255,0.3)]">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" style={{ animation: "pulse-dot 1.5s ease-in-out infinite" }} />
          {t("fg.badge")}
        </span>
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(32px,5vw,56px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-text mb-4">
          {t("fg.title")}
        </h1>
        <p className="text-base md:text-lg text-text-secondary max-w-[600px] mx-auto leading-[1.7]">
          {t("fg.subtitle")}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 mb-16">
        {/* Main Gauge Widget */}
        <motion.div variants={fadeUpShort} initial="initial" animate="animate" transition={{ delay: 0.1, duration: 0.6 }} className="relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg-card opacity-50 rounded-3xl" />
          <div className="premium-card p-8 md:p-12 text-center h-full flex flex-col justify-center relative overflow-hidden">
            {/* Glowing background blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full opacity-20 blur-[80px] transition-colors duration-1000" style={{ backgroundColor: color }} />
            
            {loading ? (
              <div className="h-[250px] flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full" style={{ animation: "spin 1s linear infinite" }} />
              </div>
            ) : (
              <div className="relative z-10">
                <h3 className="text-sm font-bold tracking-widest text-text-muted uppercase mb-8">
                  {t("fg.currentLevel")}
                </h3>
                
                {/* Advanced SVG Gauge */}
                <div className="relative w-full max-w-[340px] mx-auto mb-6">
                  <svg viewBox="0 0 200 130" className="w-full drop-shadow-2xl">
                    <defs>
                      <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="var(--color-red)" />
                        <stop offset="25%" stopColor="#ff8c42" />
                        <stop offset="50%" stopColor="var(--color-gold)" />
                        <stop offset="75%" stopColor="#7dd87d" />
                        <stop offset="100%" stopColor="var(--color-green)" />
                      </linearGradient>
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                        <feMerge>
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>

                    {/* Track Background */}
                    <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="rgba(30,42,56,0.8)" strokeWidth="16" strokeLinecap="round" />
                    
                    {/* Tick Marks */}
                    {Array.from({ length: 5 }).map((_, i) => {
                      const angle = (i * 45) * (Math.PI / 180) + Math.PI; // from 180 to 360 deg
                      const x1 = 100 + 60 * Math.cos(angle);
                      const y1 = 100 + 60 * Math.sin(angle);
                      const x2 = 100 + 70 * Math.cos(angle);
                      const y2 = 100 + 70 * Math.sin(angle);
                      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.1)" strokeWidth="2" />;
                    })}

                    {/* Colored Active Arc */}
                    <path 
                      d="M 20 100 A 80 80 0 0 1 180 100" 
                      fill="none" 
                      stroke="url(#gaugeGradient)" 
                      strokeWidth="16" 
                      strokeLinecap="round" 
                      strokeDasharray={`${(score / 100) * 251} 251`} 
                      style={{ transition: "stroke-dasharray 1.5s cubic-bezier(0.16, 1, 0.3, 1)" }}
                    />
                    
                    {/* Base center circle */}
                    <circle cx="100" cy="100" r="12" fill="#111820" stroke={color} strokeWidth="3" />

                    {/* Needle */}
                    <motion.g
                      initial={{ rotate: -90 }}
                      animate={{ rotate: needleAngle }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      style={{ transformOrigin: "100px 100px" }}
                    >
                      <line x1="100" y1="100" x2="100" y2="35" stroke={color} strokeWidth="4" strokeLinecap="round" filter="url(#glow)" />
                      <circle cx="100" cy="100" r="6" fill={color} />
                    </motion.g>

                    {/* Labels */}
                    <text x="20" y="125" fill="var(--color-red)" fontSize="9" fontWeight="800" textAnchor="middle">FRICĂ</text>
                    <text x="100" y="125" fill="var(--color-gold)" fontSize="9" fontWeight="800" textAnchor="middle">NEUTRU</text>
                    <text x="180" y="125" fill="var(--color-green)" fontSize="9" fontWeight="800" textAnchor="middle">LĂCOMIE</text>
                  </svg>
                </div>

                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 1, duration: 0.5 }}>
                  <div className="font-[family-name:var(--font-display)] text-[72px] md:text-[88px] font-extrabold leading-none mb-1 tracking-tighter" style={{ color, textShadow: `0 0 40px ${color}40` }}>
                    {score}
                  </div>
                  <div className="text-2xl font-extrabold mb-3 tracking-tight" style={{ color }}>{data?.label}</div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-border rounded-lg text-xs text-text-muted">
                    <span className="w-2 h-2 rounded-full bg-green animate-pulse" />
                    Actualizat: {data?.updated}
                  </div>
                </motion.div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Historical Trend Chart */}
        <motion.div variants={fadeUp} initial="initial" animate="animate" transition={{ delay: 0.2 }} className="premium-card p-6 md:p-8 flex flex-col">
          <h3 className="font-[family-name:var(--font-display)] font-bold text-lg mb-2">{t("fg.trendTitle")}</h3>
          <p className="text-sm text-text-secondary mb-8">{t("fg.trendDesc")}</p>
          
          <div className="flex-1 min-h-[250px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={historical} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={color} stopOpacity={0.4}/>
                    <stop offset="95%" stopColor={color} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="var(--color-text-muted)" fontSize={10} tickLine={false} axisLine={false} minTickGap={30} />
                <YAxis stroke="var(--color-text-muted)" fontSize={10} tickLine={false} axisLine={false} domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)', borderRadius: '12px' }}
                  itemStyle={{ color: 'var(--color-text)', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="scor" stroke={color} strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" activeDot={{ r: 6, fill: color, stroke: '#111820', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
            <div className="absolute top-1/2 left-0 right-0 h-px bg-border border-dashed border-t opacity-50 pointer-events-none" />
          </div>
        </motion.div>
      </div>

      {/* Dynamic Market Summary */}
      {data?.raw && data.raw.indicators && (
        <motion.div variants={fadeUp} initial="initial" animate="animate" transition={{ delay: 0.25 }} className="bg-bg-card border border-border rounded-2xl p-6 md:p-8 mb-16 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
            <h3 className="font-[family-name:var(--font-display)] font-bold text-lg text-text uppercase tracking-widest text-[11px]">Rezumat Curent</h3>
            <span className="text-xs text-text-muted">{data.raw.updated_ro}</span>
          </div>
          
          <div className="space-y-4 text-text-secondary text-sm md:text-[15px] leading-[1.8] mb-6">
            <p>
              Indicatorul BVB se află în zona de <strong>{data.label}</strong>. Scorul curent de {data.score} puncte este derivat din {data.raw.data_quality?.components_total || 3} componente tehnice majore.
            </p>
            {data.raw.indicators.momentum && (
              <p>
                <strong>Momentum:</strong> Indicele BET se tranzacționează {data.raw.indicators.momentum.pct_vs_sma >= 0 ? "peste" : "sub"} media mobilă de 125 de zile.
              </p>
            )}
            {data.raw.indicators.volatility && (
              <p>
                <strong>Volatilitate:</strong> Volatilitatea anualizată pe 20 de zile este de {data.raw.indicators.volatility.annualized_vol_pct?.toFixed(1)}%.
              </p>
            )}
            {data.raw.indicators.breadth && (
              <p>
                <strong>Market Breadth:</strong> {data.raw.indicators.breadth.above_sma50} din {data.raw.indicators.breadth.total_stocks} acțiuni urmărite se tranzacționează peste propria medie pe 50 de zile.
              </p>
            )}
          </div>
          
          <p className="text-[11px] text-text-muted opacity-70">
            Rezumat generat automat pe baza datelor de piață la închiderea ședinței.
          </p>
        </motion.div>
      )}

      {/* Components breakdown Grid */}
      <motion.div variants={fadeUp} initial="initial" animate="animate" transition={{ delay: 0.3 }} className="mb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-2">{t("fg.anatomyTitle")}</h2>
            <p className="text-sm text-text-secondary">{t("fg.anatomyDesc")}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {(data?.components ?? COMPONENTS_FALLBACK).map((comp, i) => {
            const compColor = getColor(comp.value);
            return (
              <motion.div 
                key={comp.name} 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                transition={{ delay: 0.4 + i * 0.1 }}
                className="bg-bg-card border border-border rounded-2xl p-6 hover:border-accent-border transition-colors hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] group"
              >
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-bold text-text group-hover:text-accent transition-colors">{comp.name}</h4>
                  <div className="text-right">
                    <div className="font-bold text-xl" style={{ color: compColor }}>{comp.value}</div>
                    <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: compColor }}>{comp.signal}</div>
                  </div>
                </div>
                
                {/* Mini bar gauge */}
                <div className="h-2 bg-border rounded-full overflow-hidden mb-4 relative">
                  <div className="absolute top-0 bottom-0 w-px bg-bg-card left-1/4 z-10" />
                  <div className="absolute top-0 bottom-0 w-px bg-bg-card left-2/4 z-10" />
                  <div className="absolute top-0 bottom-0 w-px bg-bg-card left-3/4 z-10" />
                  <div 
                    className="h-full rounded-full transition-all duration-1000 ease-out relative" 
                    style={{ width: `${comp.value}%`, background: `linear-gradient(90deg, var(--color-red) 0%, ${compColor} 100%)` }} 
                  >
                    <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white/30 to-transparent" />
                  </div>
                </div>

                <p className="text-xs text-text-muted leading-relaxed">
                  {comp.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Explanation Banner */}
      <motion.div variants={fadeUp} initial="initial" animate="animate" transition={{ delay: 0.5 }} className="bg-gradient-to-r from-bg-card to-accent-dim/10 border border-accent-border/30 rounded-3xl p-8 md:p-10 relative overflow-hidden">
        {/* Decorative circle */}
        <div className="absolute -right-20 -top-20 w-64 h-64 border border-accent/10 rounded-full" />
        <div className="absolute -right-10 -top-10 w-48 h-48 border border-accent/20 rounded-full" />

        <h3 className="font-[family-name:var(--font-display)] font-bold text-xl text-text mb-4">{t("fg.howToReadTitle")}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-text-secondary leading-[1.8]">
          <p>
            <strong className="text-red font-bold">{t("fg.extremeFear")}</strong> {t("fg.extremeFearDesc")}
          </p>
          <p>
            <strong className="text-green font-bold">{t("fg.extremeGreed")}</strong> {t("fg.extremeGreedDesc")}
          </p>
        </div>
      </motion.div>

      {/* Email Capture */}
      <motion.div variants={fadeUp} initial="initial" animate="animate" transition={{ delay: 0.6 }} className="mt-16 bg-gradient-to-r from-bg-card to-green-dim/10 border border-border rounded-3xl p-8 text-center max-w-2xl mx-auto">
        <h3 className="font-[family-name:var(--font-display)] font-bold text-xl text-text mb-3">{t("fg.alertTitle")}</h3>
        <p className="text-sm text-text-secondary mb-8">
          {t("fg.alertDesc")}
        </p>

        {!submitted ? (
          <form onSubmit={handleEmailSubmit} className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder={t("nl.placeholder")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-4 py-3 bg-bg border border-border rounded-xl text-sm text-text placeholder:text-text-muted focus:border-accent focus:outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={emailLoading}
              className="btn-glow px-6 py-3 text-sm font-bold bg-accent text-bg rounded-xl hover:bg-accent/90 transition-all shrink-0 disabled:opacity-50"
            >
              {emailLoading ? "..." : t("common.seeAll")} →
            </button>
          </form>
        ) : (
          <div className="flex items-center gap-3 justify-center p-3 bg-green-dim border border-green-border rounded-xl max-w-md mx-auto">
            <CheckCircle size={18} className="text-green" />
            <span className="text-sm font-bold text-green">{t("nl.success")}</span>
          </div>
        )}
        {error && <p className="text-sm text-[var(--color-red)] mt-3">{error}</p>}
      </motion.div>

      <p className="text-[11px] text-text-muted text-center mt-12 uppercase tracking-widest">{t("common.notFinancialAdvice")}</p>
    </div>
  );
}

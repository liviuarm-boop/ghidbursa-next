"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Calendar, List } from "lucide-react";
import { LanguageNotice } from "@/components/ui/LanguageNotice";

const DIVIDENDS = [
  { company: "Banca Transilvania", ticker: "TLV", dividend: "1.40 RON", yield: "4.8%", exDate: "2026-06-10", payDate: "2026-06-28", status: "Confirmat" },
  { company: "OMV Petrom", ticker: "SNP", dividend: "0.05 RON", yield: "7.1%", exDate: "2026-06-03", payDate: "2026-06-20", status: "Confirmat" },
  { company: "Hidroelectrica", ticker: "H2O", dividend: "6.90 RON", yield: "4.9%", exDate: "2026-06-17", payDate: "2026-07-07", status: "Confirmat" },
  { company: "BRD-Groupe SG", ticker: "BRD", dividend: "1.85 RON", yield: "8.4%", exDate: "2026-06-12", payDate: "2026-06-30", status: "Confirmat" },
  { company: "Romgaz", ticker: "SNG", dividend: "0.55 RON", yield: "6.8%", exDate: "2026-06-05", payDate: "2026-06-23", status: "Confirmat" },
  { company: "Transgaz", ticker: "TGN", dividend: "36.00 RON", yield: "9.8%", exDate: "2026-06-24", payDate: "2026-07-14", status: "Estimat" },
  { company: "Nuclearelectrica", ticker: "SNN", dividend: "3.20 RON", yield: "5.5%", exDate: "2026-06-19", payDate: "2026-07-09", status: "Estimat" },
  { company: "Transelectrica", ticker: "TEL", dividend: "4.50 RON", yield: "10.5%", exDate: "2026-06-26", payDate: "2026-07-16", status: "Estimat" },
  { company: "Fondul Proprietatea", ticker: "FP", dividend: "0.12 RON", yield: "4.2%", exDate: "2026-07-08", payDate: "2026-07-28", status: "Estimat" },
  { company: "Digi Communications", ticker: "DIGI", dividend: "2.80 RON", yield: "5.3%", exDate: "2026-07-15", payDate: "2026-08-04", status: "Estimat" },
];

const MONTH_NAMES = ["Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie", "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"];
const DAY_NAMES = ["Lu", "Ma", "Mi", "Jo", "Vi", "Sâ", "Du"];

function parseDate(s: string) {
  return new Date(s + "T00:00:00");
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfWeek(year: number, month: number) {
  const d = new Date(year, month, 1).getDay();
  return d === 0 ? 6 : d - 1; // Monday = 0
}

function formatDateRo(iso: string) {
  const d = parseDate(iso);
  return `${d.getDate()} ${MONTH_NAMES[d.getMonth()].toLowerCase().slice(0, 3)} ${d.getFullYear()}`;
}

export function CalendarContent() {
  const [viewMode, setViewMode] = useState<"calendar" | "table">("calendar");
  const [currentMonth, setCurrentMonth] = useState(5); // June (0-indexed)
  const [currentYear] = useState(2026);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const prevMonth = () => { setCurrentMonth((m) => (m === 0 ? 11 : m - 1)); setSelectedDay(null); };
  const nextMonth = () => { setCurrentMonth((m) => (m === 11 ? 0 : m + 1)); setSelectedDay(null); };

  // Events on each day
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfWeek(currentYear, currentMonth);

  const dayEvents = (day: number) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return DIVIDENDS.filter((d) => d.exDate === dateStr || d.payDate === dateStr).map((d) => ({
      ...d,
      type: d.exDate === dateStr ? "ex" as const : "pay" as const,
    }));
  };

  const selectedEvents = selectedDay ? dayEvents(selectedDay) : [];

  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20">
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
        <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
        <span>›</span>
        <span className="text-text-secondary">Calendar dividende</span>
      </div>
      <LanguageNotice />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <span className="inline-flex text-[11px] font-bold tracking-[0.12em] uppercase text-green bg-green-dim border border-green-border px-3 py-1.5 rounded-full mb-4">
          Actualizat 2026
        </span>
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,42px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-text mb-3">
          Calendar <span className="gradient-text">dividende BVB</span> 2026
        </h1>
        <p className="text-base text-text-secondary max-w-[520px] leading-[1.7]">
          Date ex-dividend și plată pentru companiile principale de pe BVB. Click pe o zi pentru detalii.
        </p>
      </motion.div>

      {/* View toggle */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-accent inline-block" />
          <span className="text-xs text-text-muted">Ex-dividend</span>
          <span className="w-3 h-3 rounded-full bg-green inline-block ml-3" />
          <span className="text-xs text-text-muted">Plată</span>
        </div>
        <div className="flex border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => setViewMode("calendar")}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold transition-colors ${
              viewMode === "calendar" ? "bg-accent text-bg" : "text-text-muted hover:text-text"
            }`}
          >
            <Calendar size={14} /> Calendar
          </button>
          <button
            onClick={() => setViewMode("table")}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold transition-colors ${
              viewMode === "table" ? "bg-accent text-bg" : "text-text-muted hover:text-text"
            }`}
          >
            <List size={14} /> Tabel
          </button>
        </div>
      </div>

      {viewMode === "calendar" ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {/* Month navigation */}
          <div className="flex items-center justify-between mb-4">
            <button onClick={prevMonth} className="p-2 rounded-lg border border-border hover:border-accent-border transition-colors">
              <ChevronLeft size={18} className="text-text-muted" />
            </button>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-text">
              {MONTH_NAMES[currentMonth]} {currentYear}
            </h2>
            <button onClick={nextMonth} className="p-2 rounded-lg border border-border hover:border-accent-border transition-colors">
              <ChevronRight size={18} className="text-text-muted" />
            </button>
          </div>

          {/* Calendar grid */}
          <div className="bg-bg-card border border-border rounded-2xl overflow-hidden">
            {/* Day headers */}
            <div className="grid grid-cols-7 bg-white/[0.03]">
              {DAY_NAMES.map((d) => (
                <div key={d} className="p-3 text-center text-[11px] font-bold tracking-wider uppercase text-text-muted border-b border-border">
                  {d}
                </div>
              ))}
            </div>
            {/* Day cells */}
            <div className="grid grid-cols-7">
              {/* Empty cells before first day */}
              {Array.from({ length: firstDay }, (_, i) => (
                <div key={`empty-${i}`} className="p-3 min-h-[80px] border-b border-r border-border bg-white/[0.01]" />
              ))}
              {/* Actual days */}
              {Array.from({ length: daysInMonth }, (_, i) => {
                const day = i + 1;
                const events = dayEvents(day);
                const isSelected = selectedDay === day;
                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(isSelected ? null : day)}
                    className={`p-2 min-h-[80px] border-b border-r border-border text-left transition-colors relative ${
                      events.length > 0 ? "cursor-pointer hover:bg-accent-dim/20" : "cursor-default"
                    } ${isSelected ? "bg-accent-dim/30 border-accent-border" : ""}`}
                  >
                    <span className={`text-xs font-bold ${events.length > 0 ? "text-text" : "text-text-muted"}`}>
                      {day}
                    </span>
                    {events.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {events.map((ev, j) => (
                          <div
                            key={j}
                            className="flex items-center gap-1"
                            title={`${ev.ticker} — ${ev.type === "ex" ? "Ex-dividend" : "Plată"}`}
                          >
                            <span
                              className={`w-2 h-2 rounded-full ${ev.type === "ex" ? "bg-accent" : "bg-green"}`}
                            />
                            <span className="text-[10px] font-bold text-text-secondary hidden sm:inline">
                              {ev.ticker}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected day detail */}
          <AnimatePresence>
            {selectedDay && selectedEvents.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-4 bg-bg-card border border-accent-border rounded-xl p-5"
              >
                <h3 className="font-[family-name:var(--font-display)] font-bold text-text mb-3">
                  {selectedDay} {MONTH_NAMES[currentMonth]} {currentYear}
                </h3>
                <div className="space-y-3">
                  {selectedEvents.map((ev, i) => (
                    <div key={i} className="flex items-center justify-between gap-4 p-3 bg-white/[0.03] rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className={`w-2.5 h-2.5 rounded-full ${ev.type === "ex" ? "bg-accent" : "bg-green"}`} />
                        <div>
                          <div className="text-sm font-bold text-text">
                            <Link href={`/actiune/${ev.ticker.toLowerCase()}`} className="text-accent hover:underline">{ev.ticker}</Link>
                            <span className="text-text-muted font-normal ml-2">{ev.company}</span>
                          </div>
                          <div className="text-xs text-text-muted mt-0.5">
                            {ev.type === "ex" ? "📅 Data ex-dividend" : "💰 Data de plată"} · {ev.dividend} · Yield: {ev.yield}
                          </div>
                        </div>
                      </div>
                      <span className={`tag ${ev.status === "Confirmat" ? "tag-green" : "tag-gold"}`}>{ev.status}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ) : (
        /* Table view — original */
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-white/[0.02]">
                {["Companie", "Ticker", "Dividend/Acț.", "Yield", "Ex-Dividend", "Plată", "Status"].map(h => (
                  <th key={h} className="p-3.5 text-left text-[11px] font-bold tracking-[0.1em] uppercase text-text-muted border-b border-border">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DIVIDENDS.map((d, i) => (
                <motion.tr key={d.ticker} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }} className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-4 text-sm font-semibold text-text border-b border-border">{d.company}</td>
                  <td className="p-4 text-sm font-bold text-accent border-b border-border">
                    <Link href={`/actiune/${d.ticker.toLowerCase()}`} className="hover:underline">{d.ticker}</Link>
                  </td>
                  <td className="p-4 text-sm text-text border-b border-border font-mono">{d.dividend}</td>
                  <td className="p-4 text-sm text-green font-bold border-b border-border">{d.yield}</td>
                  <td className="p-4 text-sm text-text-secondary border-b border-border">{formatDateRo(d.exDate)}</td>
                  <td className="p-4 text-sm text-text-secondary border-b border-border">{formatDateRo(d.payDate)}</td>
                  <td className="p-4 text-sm border-b border-border">
                    <span className={`tag ${d.status === "Confirmat" ? "tag-green" : "tag-gold"}`}>{d.status}</span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}

      <p className="text-[11px] text-text-muted mt-4 text-center">Date orientative. Verifică datele oficiale pe site-ul BVB.</p>
    </div>
  );
}

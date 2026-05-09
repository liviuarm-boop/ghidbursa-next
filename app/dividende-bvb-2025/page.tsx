import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Calendar Dividende BVB 2025 — Randamente și Date Ex-Dividend | GhidBursa.ro",
  description: "Calendar dividende BVB 2025: randamente, date ex-dividend și plată pentru toate companiile listate.",
};

export default function DividendeBVB2025Page() {
  return (
    <div className="section-inner pt-[calc(var(--nav-h)+var(--ticker-h)+40px)] pb-20">
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
        <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
        <span>›</span>
        <Link href="/calendar-dividende" className="hover:text-accent transition-colors">Calendar Dividende</Link>
        <span>›</span>
        <span className="text-text-secondary">2025</span>
      </div>

      <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,5vw,42px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-text mb-4">
        Dividende BVB <span className="gradient-text">2025</span>
      </h1>
      <p className="text-base text-text-secondary max-w-[600px] leading-[1.7] mb-8">
        Calendarul complet al dividendelor plătite de companiile listate la BVB în anul 2025. Verifică datele actualizate pe pagina principală.
      </p>

      <div className="bg-bg-card border border-border rounded-2xl p-6 mb-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-2xl">📅</span>
          <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-text">
            Calendarul 2025 este acum arhivat
          </h2>
        </div>
        <p className="text-sm text-text-muted leading-relaxed mb-4">
          Sezonul de dividende 2025 s-a încheiat. Pentru dividendele din 2026, vizitează calendarul actualizat.
        </p>
        <Link
          href="/calendar-dividende"
          className="btn-glow inline-flex items-center px-5 py-2.5 text-sm font-bold bg-accent text-bg rounded-xl hover:bg-accent/90 transition-all no-underline"
        >
          Vezi Calendar Dividende 2026 →
        </Link>
      </div>

      <div className="p-4 rounded-xl text-[12px] text-text-muted leading-relaxed border" style={{ background: "rgba(255,184,0,.04)", borderColor: "rgba(255,184,0,.12)" }}>
        Datele sunt informative. Verificați datele oficiale pe <a href="https://iris.bvb.ro" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">iris.bvb.ro</a>.
      </div>
    </div>
  );
}

"use client";

import { motion, Variants } from "framer-motion";
import { LanguageNotice } from "@/components/ui/LanguageNotice";
import Link from "next/link";
import { BrokerLogo } from "@/components/ui/BrokerLogo";
import { AFFILIATE_LINKS } from "@/lib/constants";

interface BrokerReviewData {
  name: string;
  slug: string;
  score: number;
  logoUrl: string;
  verdict: string;
  scores: { label: string; score: number }[];
  pros: string[];
  cons: string[];
  commissions: { type: string; fee: string; note: string; highlight: boolean }[];
  facts: { key: string; val: string; good?: boolean }[];
  sections: { id: string; title: string; content: string }[];
  riskWarning: string;
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export function BrokerReviewContent({ data }: { data: BrokerReviewData }) {
  const aff = AFFILIATE_LINKS[data.slug as keyof typeof AFFILIATE_LINKS];
  const hasLink = aff?.hasCTA && "href" in aff;
  const affHref = hasLink ? (aff as { href: string }).href : null;

  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 items-start pt-4">
        {/* ── Main ── */}
        <main>
          <div className="flex items-center gap-2 text-xs text-text-muted mb-6">
            <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
            <span>›</span>
            <Link href="/brokeri" className="hover:text-accent transition-colors">Brokeri</Link>
            <span>›</span>
            <span className="text-text-secondary">Review {data.name}</span>
          </div>
          <LanguageNotice />
          <span className="inline-block text-[11px] font-bold tracking-[0.12em] uppercase text-accent bg-accent-dim border border-accent-border px-3 py-1.5 rounded mb-5">
            Review broker
          </span>

          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,48px)] font-extrabold leading-[1.08] tracking-[-0.01em] text-text mb-5">
            {data.name} România 2026: Review complet.
          </motion.h1>

          <div className="flex items-center gap-5 text-[13px] text-text-muted py-5 border-y border-border mb-10">
            <span>Actualizat: 2026</span>
            <span>10 min lectură</span>
            <span>Verificat de echipa GhidBursa</span>
          </div>

          {/* Score Hero */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" className="bg-bg-card border border-border rounded-2xl p-8 mb-10 flex flex-col md:flex-row gap-8 items-center">
            <div className="text-center shrink-0">
              <BrokerLogo src={data.logoUrl} alt={data.name} size={48} className="mx-auto mb-3" />
              <div className="font-[family-name:var(--font-display)] text-[72px] font-bold leading-none bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, var(--color-accent), var(--color-green))" }}>
                {data.score}
              </div>
              <div className="text-xs text-text-muted mt-2">Scor GhidBursa</div>
            </div>
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {data.scores.map((bar) => (
                <div key={bar.label} className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-[13px] text-text-muted">
                    <span>{bar.label}</span>
                    <span className="text-text font-semibold">{bar.score}</span>
                  </div>
                  <div className="h-1.5 bg-border rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-accent to-green" style={{ width: `${bar.score * 10}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Verdict */}
          <div className="bg-green-dim/30 border border-green-border rounded-xl p-6 mb-10">
            <h3 className="font-[family-name:var(--font-display)] font-bold text-base text-green mb-3 flex items-center gap-2">✓ Verdictul GhidBursa</h3>
            <p className="text-[15px] text-text leading-[1.7]">{data.verdict}</p>
          </div>

          {/* Pros/Cons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border rounded-xl overflow-hidden mb-10">
            <div className="bg-bg-card p-6">
              <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-green mb-4">✓ Avantaje</h4>
              <ul className="space-y-2.5">
                {data.pros.map((p) => (
                  <li key={p} className="flex gap-2.5 text-sm text-text-secondary"><span className="text-green font-bold shrink-0">✓</span>{p}</li>
                ))}
              </ul>
            </div>
            <div className="bg-bg-card p-6">
              <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-[var(--color-red)] mb-4">✗ Dezavantaje</h4>
              <ul className="space-y-2.5">
                {data.cons.map((c) => (
                  <li key={c} className="flex gap-2.5 text-sm text-text-secondary"><span className="text-[var(--color-red)] font-bold shrink-0">✗</span>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Commission Table */}
          <h2 className="font-[family-name:var(--font-display)] text-[28px] font-bold text-text pt-10 border-t border-border mt-10 mb-5">Comisioane {data.name}</h2>
          <div className="overflow-x-auto rounded-xl border border-border mb-10">
            <table className="w-full border-collapse min-w-[500px]">
              <thead>
                <tr className="bg-white/[0.02]">
                  <th className="p-3.5 text-left text-[11px] font-bold tracking-[0.1em] uppercase text-text-muted border-b border-border">Tip</th>
                  <th className="p-3.5 text-left text-[11px] font-bold tracking-[0.1em] uppercase text-text-muted border-b border-border">Comision</th>
                  <th className="p-3.5 text-left text-[11px] font-bold tracking-[0.1em] uppercase text-text-muted border-b border-border">Detalii</th>
                </tr>
              </thead>
              <tbody>
                {data.commissions.map((row) => (
                  <tr key={row.type} className={`hover:bg-white/[0.02] ${row.highlight ? "text-green font-semibold" : ""}`}>
                    <td className="p-4 text-sm border-b border-border">{row.highlight ? <strong>{row.type}</strong> : row.type}</td>
                    <td className="p-4 text-sm border-b border-border">{row.highlight ? <strong>{row.fee}</strong> : row.fee}</td>
                    <td className="p-4 text-sm border-b border-border text-text-secondary">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Article Sections */}
          {data.sections.map((sec) => (
            <div key={sec.id}>
              <h2 id={sec.id} className="font-[family-name:var(--font-display)] text-[28px] font-bold text-text pt-10 border-t border-border mt-10 mb-5">{sec.title}</h2>
              <p className="text-base text-text-secondary/85 leading-[1.8] mb-4">{sec.content}</p>
            </div>
          ))}

          {/* Bottom CTA */}
          <div className="bg-gradient-to-r from-accent-dim/30 to-green-dim/20 border border-accent-border/40 rounded-2xl p-8 text-center mt-10">
            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-text mb-2">
              {affHref ? `Accesează ${data.name}` : `Compară ${data.name} cu alți brokeri`}
            </h3>
            {affHref ? (
              <a href={affHref} target="_blank" rel="nofollow noopener sponsored" className="btn-glow inline-flex items-center px-8 py-3.5 text-base font-bold bg-accent text-bg rounded-xl hover:bg-accent/90 transition-colors mt-3">
                Vezi platforma {data.name} →
              </a>
            ) : (
              <Link href="/brokeri" className="btn-glow inline-flex items-center px-8 py-3.5 text-base font-bold bg-accent text-bg rounded-xl hover:bg-accent/90 transition-colors mt-3">
                Compară toți brokerii →
              </Link>
            )}
            <br />
            <Link href="/brokeri" className="inline-block mt-3 text-sm text-text-muted hover:text-accent transition-colors">← Înapoi la comparativ</Link>
            <p className="text-[10px] text-text-muted mt-3 opacity-70">{affHref ? "Link afiliere." : ""} Nu constituie consultanță financiară.</p>
          </div>

          {/* Risk Warning */}
          <div className="mt-8 text-[10px] text-text-muted/50 leading-[1.6] text-center max-w-[600px] mx-auto">
            {data.riskWarning}
          </div>
        </main>

        {/* ── Sidebar ── */}
        <aside className="hidden lg:flex flex-col gap-6 sticky top-[100px]">
          <div className="bg-bg-card border border-border rounded-2xl p-8 text-center">
            <div className="font-[family-name:var(--font-display)] text-[52px] font-bold leading-none bg-clip-text text-transparent mb-1" style={{ backgroundImage: "linear-gradient(135deg, var(--color-accent), var(--color-green))" }}>{data.score}</div>
            <div className="text-xs text-text-muted mb-6">Scor GhidBursa 2026</div>
            {affHref ? (
              <a href={affHref} target="_blank" rel="nofollow noopener sponsored" className="block w-full py-3.5 text-center font-bold bg-accent text-bg rounded-lg hover:bg-accent/90 transition-colors mb-3">→ Vezi platforma</a>
            ) : (
              <Link href="/brokeri" className="block w-full py-3.5 text-center font-bold bg-accent text-bg rounded-lg hover:bg-accent/90 transition-colors mb-3">→ Compară brokeri</Link>
            )}
            <Link href="/brokeri" className="block w-full py-3 text-center text-sm text-text-muted border border-border rounded-lg hover:border-text hover:text-text transition-colors">Comparativ complet</Link>
          </div>

          <div className="bg-bg-card border border-border rounded-2xl p-6">
            <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-text mb-4">Cuprins</h4>
            <ul className="space-y-2">
              {data.sections.map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="flex items-center gap-2 text-[13px] text-text-muted hover:text-accent transition-colors"><span className="w-1 h-1 bg-border rounded-full shrink-0" />{s.title}</a></li>
              ))}
            </ul>
          </div>

          <div className="bg-bg-card border border-border rounded-2xl p-6">
            <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-text mb-4">Fapte rapide</h4>
            {data.facts.map((f) => (
              <div key={f.key} className="flex justify-between items-center py-3 border-b border-border last:border-b-0 last:pb-0 text-[13px]">
                <span className="text-text-muted">{f.key}</span>
                <span className={`font-semibold text-right ${f.good === true ? "text-green" : f.good === false ? "text-[var(--color-red)]" : "text-text"}`}>{f.val}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

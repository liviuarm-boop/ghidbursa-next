"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { LanguageNotice } from "@/components/ui/LanguageNotice";

export function CumAlegiBrokerContent() {
  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20 max-w-4xl mx-auto">
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
        <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
        <span>›</span>
        <Link href="/ghiduri" className="hover:text-accent transition-colors">Ghiduri</Link>
        <span>›</span>
        <span className="text-text-secondary">Alegere Broker</span>
      </div>
      <LanguageNotice />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10 text-center">
        <span className="inline-block px-3 py-1 bg-accent-dim/10 border border-accent-border text-[11px] font-bold tracking-[0.12em] uppercase text-accent rounded-md mb-4">
          Ghid Strategic
        </span>
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.1] tracking-[-0.01em] text-text mb-4">
          Cum alegi un broker în România
        </h1>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Un broker bun nu este doar cel mai ieftin: contează reglementarea, produsele disponibile, costurile totale, fiscalitatea, suportul și modul în care platforma explică riscurile.
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent-border transition-colors">
          <div className="text-[10px] font-bold tracking-widest uppercase text-accent mb-3">1</div>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold mb-2">Reglementare</h3>
          <p className="text-sm text-text-secondary">Verifică entitatea legală, autoritatea de supraveghere și țara în care este autorizată.</p>
        </div>
        <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent-border transition-colors">
          <div className="text-[10px] font-bold tracking-widest uppercase text-accent2 mb-3">2</div>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold mb-2">Cost total</h3>
          <p className="text-sm text-text-secondary">Nu compara doar comisionul de cumpărare; include spread, FX, custodie, retragere și conversie valutară.</p>
        </div>
        <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent-border transition-colors">
          <div className="text-[10px] font-bold tracking-widest uppercase text-gold mb-3">3</div>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold mb-2">Potrivire</h3>
          <p className="text-sm text-text-secondary">Pentru BVB, ETF-uri globale sau CFD-uri ai nevoi diferite și riscuri diferite.</p>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-6 mb-12">
        <div className="bg-black/20 border border-white/5 rounded-xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold mb-3">Checklist înainte să deschizi cont</h2>
          <p className="text-text-secondary leading-relaxed">Verifică dacă brokerul oferă instrumentele de care ai nevoie, dacă are documente clare în limba relevantă, cum raportează taxele și cât de ușor este să retragi bani. Pentru produse cu levier, citește întotdeauna avertismentul de risc.</p>
        </div>
        <div className="bg-black/20 border border-white/5 rounded-xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold mb-3">Când alegi un broker pentru BVB</h2>
          <p className="text-text-secondary leading-relaxed">Uită-te la accesul la piața locală, costurile pe ordin, disponibilitatea rapoartelor, suportul pentru dividende și dacă poți exporta istoricul tranzacțiilor pentru declarații fiscale.</p>
        </div>
        <div className="bg-black/20 border border-white/5 rounded-xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold mb-3">Când alegi un broker internațional</h2>
          <p className="text-text-secondary leading-relaxed">Pentru ETF-uri și acțiuni internaționale, compară comisioanele de schimb valutar, fracțiile de acțiuni, protecția investitorilor și jurisdicția contului.</p>
        </div>
      </motion.div>

      <div className="flex justify-center gap-4 mb-12">
        <Link href="/brokeri" className="btn-glow inline-flex px-6 py-3 bg-accent text-bg font-bold rounded-xl text-sm">
          Compară Brokeri →
        </Link>
      </div>

      <section className="bg-black/40 border border-border rounded-lg p-5 text-xs text-text-muted leading-relaxed">
        <strong>Notă:</strong> materialul este educațional și informativ. Nu reprezintă recomandare personalizată de investiții, consultanță fiscală sau ofertă de cumpărare/vânzare.
      </section>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { LanguageNotice } from "@/components/ui/LanguageNotice";

export function FidelisVsTezaurContent() {
  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20 max-w-4xl mx-auto">
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
        <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
        <span>›</span>
        <Link href="/ghiduri" className="hover:text-accent transition-colors">Ghiduri</Link>
        <span>›</span>
        <span className="text-text-secondary">Fidelis vs Tezaur</span>
      </div>
      <LanguageNotice />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10 text-center">
        <span className="inline-block px-3 py-1 bg-accent-dim/10 border border-accent-border text-[11px] font-bold tracking-[0.12em] uppercase text-accent rounded-md mb-4">
          Ghid Strategic
        </span>
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.1] tracking-[-0.01em] text-text mb-4">
          Fidelis vs Tezaur: ce alegi ca investitor român
        </h1>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Fidelis și Tezaur sunt ambele titluri de stat, dar se cumpără diferit și au experiențe diferite pentru investitor.
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent-border transition-colors">
          <div className="text-[10px] font-bold tracking-widest uppercase text-accent mb-3">Fidelis</div>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold mb-2">Listate la bursă</h3>
          <p className="text-sm text-text-secondary">Fidelis se poate tranzacționa pe piața secundară prin broker, ceea ce adaugă lichiditate, dar și variație de preț.</p>
        </div>
        <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent-border transition-colors">
          <div className="text-[10px] font-bold tracking-widest uppercase text-accent2 mb-3">Tezaur</div>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold mb-2">Simplu pentru economisire</h3>
          <p className="text-sm text-text-secondary">Tezaur este orientat spre cumpărare și păstrare până la maturitate prin canale de stat.</p>
        </div>
        <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent-border transition-colors">
          <div className="text-[10px] font-bold tracking-widest uppercase text-gold mb-3">Alegere</div>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold mb-2">Depinde de obiectiv</h3>
          <p className="text-sm text-text-secondary">Pentru flexibilitate poți prefera Fidelis; pentru simplitate absolută, Tezaur poate fi mai potrivit.</p>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-6 mb-12">
        <div className="bg-black/20 border border-white/5 rounded-xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold mb-3">Diferența principală</h2>
          <p className="text-text-secondary leading-relaxed">Fidelis este listat la BVB și poate fi vândut înainte de scadență prin broker, la prețul pieței. Tezaur este mai simplu pentru deținere până la maturitate, dar nu are aceeași experiență de tranzacționare la bursă.</p>
        </div>
        <div className="bg-black/20 border border-white/5 rounded-xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold mb-3">Riscuri și limitări</h2>
          <p className="text-text-secondary leading-relaxed">Titlurile de stat au risc redus față de acțiuni, dar nu sunt complet lipsite de risc: există risc de dobândă, lichiditate și oportunitate. Dacă vinzi înainte de scadență, prețul poate fi diferit de valoarea nominală.</p>
        </div>
        <div className="bg-black/20 border border-white/5 rounded-xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold mb-3">Cum alegi</h2>
          <p className="text-text-secondary leading-relaxed">Alege în funcție de orizontul de timp, moneda în care economisești (Fidelis are și EUR), nevoia de lichiditate, accesul la broker și modul în care vrei să gestionezi documentele.</p>
        </div>
      </motion.div>

      <div className="flex justify-center gap-4 mb-12">
        <Link href="/fidelis-2025" className="btn-glow inline-flex px-6 py-3 bg-accent text-bg font-bold rounded-xl text-sm">
          Ghid Complet Fidelis 2026 →
        </Link>
      </div>

      <section className="bg-black/40 border border-border rounded-lg p-5 text-xs text-text-muted leading-relaxed">
        <strong>Notă:</strong> materialul este educațional și informativ. Nu reprezintă recomandare personalizată de investiții, consultanță fiscală sau ofertă de cumpărare/vânzare.
      </section>
    </div>
  );
}

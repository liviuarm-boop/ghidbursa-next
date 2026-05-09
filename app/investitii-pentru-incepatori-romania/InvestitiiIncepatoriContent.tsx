"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { LanguageNotice } from "@/components/ui/LanguageNotice";

export function InvestitiiIncepatoriContent() {
  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20 max-w-4xl mx-auto">
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
        <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
        <span>›</span>
        <Link href="/ghiduri" className="hover:text-accent transition-colors">Ghiduri</Link>
        <span>›</span>
        <span className="text-text-secondary">Începători</span>
      </div>
      <LanguageNotice />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10 text-center">
        <span className="inline-block px-3 py-1 bg-accent-dim/10 border border-accent-border text-[11px] font-bold tracking-[0.12em] uppercase text-accent rounded-md mb-4">
          Ghid Strategic
        </span>
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.1] tracking-[-0.01em] text-text mb-4">
          Investiții pentru începători în România
        </h1>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Primul obiectiv nu este să găsești „acțiunea perfectă”, ci să construiești un sistem simplu: fond de siguranță, costuri mici, risc înțeles și disciplină.
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent-border transition-colors">
          <div className="text-[10px] font-bold tracking-widest uppercase text-accent mb-3">Start</div>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold mb-2">Fond de siguranță</h3>
          <p className="text-sm text-text-secondary">Înainte de investiții riscante, păstrează bani pentru urgențe și cheltuieli neprevăzute.</p>
        </div>
        <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent-border transition-colors">
          <div className="text-[10px] font-bold tracking-widest uppercase text-accent2 mb-3">Simplu</div>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold mb-2">Diversificare</h3>
          <p className="text-sm text-text-secondary">Pentru mulți începători, ETF-urile și titlurile de stat sunt mai ușor de gestionat decât pariurile pe acțiuni individuale.</p>
        </div>
        <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent-border transition-colors">
          <div className="text-[10px] font-bold tracking-widest uppercase text-gold mb-3">Taxe</div>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold mb-2">Documentează tot</h3>
          <p className="text-sm text-text-secondary">Păstrează istoricul tranzacțiilor, dividendele și rapoartele brokerului pentru declarații.</p>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-6 mb-12">
        <div className="bg-black/20 border border-white/5 rounded-xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold mb-3">Ordinea recomandată</h2>
          <p className="text-text-secondary leading-relaxed">Începe cu educația financiară de bază, fond de siguranță, reducerea datoriilor scumpe, apoi investiții diversificate. Nu folosi bani de care ai nevoie pe termen scurt.</p>
        </div>
        <div className="bg-black/20 border border-white/5 rounded-xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold mb-3">Ce produse să înțelegi prima dată</h2>
          <p className="text-text-secondary leading-relaxed">Titluri de stat, ETF-uri, fonduri, acțiuni individuale și CFD-uri sunt produse diferite. CFD-urile implică levier și risc ridicat; nu sunt potrivite pentru orice începător.</p>
        </div>
        <div className="bg-black/20 border border-white/5 rounded-xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold mb-3">Cum eviți greșelile mari</h2>
          <p className="text-text-secondary leading-relaxed">Evită promisiunile de câștig rapid, bonusurile agresive, concentrarea excesivă pe o singură acțiune și ignorarea taxelor. Citește documentele oficiale ale brokerului.</p>
        </div>
      </motion.div>

      <div className="flex justify-center gap-4 mb-12 flex-wrap">
        <Link href="/portofoliu-incepator" className="btn-glow inline-flex px-6 py-3 bg-accent text-bg font-bold rounded-xl text-sm">
          Vezi modele de portofoliu →
        </Link>
        <Link href="/cum-investesti-bvb" className="inline-flex px-6 py-3 bg-white/5 border border-border hover:border-text transition-colors text-text font-bold rounded-xl text-sm">
          Cum investești la BVB
        </Link>
      </div>

      <section className="bg-black/40 border border-border rounded-lg p-5 text-xs text-text-muted leading-relaxed">
        <strong>Notă:</strong> materialul este educațional și informativ. Nu reprezintă recomandare personalizată de investiții, consultanță fiscală sau ofertă de cumpărare/vânzare.
      </section>
    </div>
  );
}

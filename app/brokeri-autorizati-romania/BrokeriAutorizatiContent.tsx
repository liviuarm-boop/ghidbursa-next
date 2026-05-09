"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { LanguageNotice } from "@/components/ui/LanguageNotice";

export function BrokeriAutorizatiContent() {
  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20 max-w-4xl mx-auto">
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
        <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
        <span>›</span>
        <Link href="/ghiduri" className="hover:text-accent transition-colors">Ghiduri</Link>
        <span>›</span>
        <span className="text-text-secondary">Verificare ASF</span>
      </div>
      <LanguageNotice />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10 text-center">
        <span className="inline-block px-3 py-1 bg-accent-dim/10 border border-accent-border text-[11px] font-bold tracking-[0.12em] uppercase text-accent rounded-md mb-4">
          Ghid Strategic
        </span>
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.1] tracking-[-0.01em] text-text mb-4">
          Brokeri autorizați și reglementați: ce verifici înainte să investești
        </h1>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Înainte să depui bani, verifică dacă firma care îți oferă serviciul de investiții este autorizată, înregistrată sau reglementată de o autoritate relevantă.
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent-border transition-colors">
          <div className="text-[10px] font-bold tracking-widest uppercase text-accent mb-3">ASF</div>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold mb-2">Verificare locală</h3>
          <p className="text-sm text-text-secondary">ASF publică registre pentru entități autorizate, avizate sau supravegheate în România.</p>
        </div>
        <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent-border transition-colors">
          <div className="text-[10px] font-bold tracking-widest uppercase text-accent2 mb-3">UE</div>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold mb-2">Pașaportare servicii</h3>
          <p className="text-sm text-text-secondary">Unele firme europene pot opera transfrontalier, dar trebuie să înțelegi entitatea cu care contractezi.</p>
        </div>
        <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent-border transition-colors">
          <div className="text-[10px] font-bold tracking-widest uppercase text-red mb-3">Risc</div>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold mb-2">Nu confunda brandul cu entitatea</h3>
          <p className="text-sm text-text-secondary">Același brand poate opera prin entități diferite, cu reguli și protecții diferite.</p>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-6 mb-12">
        <div className="bg-black/20 border border-white/5 rounded-xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold mb-3">Ce înseamnă „autorizat”</h2>
          <p className="text-text-secondary leading-relaxed">Autorizarea arată că o entitate este supravegheată într-un cadru legal. Nu înseamnă că investițiile sunt fără risc sau că performanța este garantată.</p>
        </div>
        <div className="bg-black/20 border border-white/5 rounded-xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold mb-3">Ce verifici în practică</h2>
          <p className="text-text-secondary leading-relaxed">Caută numele legal exact, numărul de licență, autoritatea de reglementare, țara, categoria serviciilor și documentele de risc. Nu te baza doar pe logo-uri sau afirmații comerciale.</p>
        </div>
        <div className="bg-black/20 border border-white/5 rounded-xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold mb-3 text-red">Semnale de alarmă</h2>
          <p className="text-text-secondary leading-relaxed">Promisiuni de randament garantat, bonusuri agresive, presiune la telefon, lipsa documentelor legale și imposibilitatea de a identifica entitatea legală sunt motive clare să te oprești.</p>
        </div>
      </motion.div>

      <div className="flex justify-center gap-4 mb-12">
        <Link href="/brokeri" className="btn-glow inline-flex px-6 py-3 bg-accent text-bg font-bold rounded-xl text-sm">
          Compară Brokeri Autorizați →
        </Link>
      </div>

      <section className="bg-black/40 border border-border rounded-lg p-5 text-xs text-text-muted leading-relaxed">
        <strong>Notă:</strong> materialul este educațional și informativ. Nu reprezintă recomandare personalizată de investiții, consultanță fiscală sau ofertă de cumpărare/vânzare. Verificați mereu platforma ASF sau ESMA pentru datele oficiale la zi.
      </section>
    </div>
  );
}

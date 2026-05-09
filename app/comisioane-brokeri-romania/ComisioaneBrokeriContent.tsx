"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { LanguageNotice } from "@/components/ui/LanguageNotice";

export function ComisioaneBrokeriContent() {
  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20 max-w-4xl mx-auto">
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
        <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
        <span>›</span>
        <Link href="/ghiduri" className="hover:text-accent transition-colors">Ghiduri</Link>
        <span>›</span>
        <span className="text-text-secondary">Comisioane</span>
      </div>
      <LanguageNotice />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10 text-center">
        <span className="inline-block px-3 py-1 bg-accent-dim/10 border border-accent-border text-[11px] font-bold tracking-[0.12em] uppercase text-accent rounded-md mb-4">
          Ghid Strategic
        </span>
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.1] tracking-[-0.01em] text-text mb-4">
          Comisioane brokeri România: ce costuri compari cu adevărat
        </h1>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Cel mai bun broker nu este mereu cel cu „zero comision”. Costul real poate veni din spread, curs valutar, retragere, custodie sau produse cu levier.
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent-border transition-colors">
          <div className="text-[10px] font-bold tracking-widest uppercase text-accent mb-3">Cost</div>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold mb-2">Comision pe ordin</h3>
          <p className="text-sm text-text-secondary">Important pentru investitorii activi și pentru cei care cumpără frecvent sume mici.</p>
        </div>
        <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent-border transition-colors">
          <div className="text-[10px] font-bold tracking-widest uppercase text-accent2 mb-3">FX</div>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold mb-2">Conversie valutară</h3>
          <p className="text-sm text-text-secondary">Pentru ETF-uri sau acțiuni în USD/EUR, schimbul valutar poate conta mai mult decât comisionul de tranzacționare.</p>
        </div>
        <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent-border transition-colors">
          <div className="text-[10px] font-bold tracking-widest uppercase text-gold mb-3">Spread</div>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold mb-2">Cost invizibil</h3>
          <p className="text-sm text-text-secondary">La CFD-uri și unele instrumente, spreadul (diferența cumpărare/vânzare) poate fi costul principal.</p>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-6 mb-12">
        <div className="bg-black/20 border border-white/5 rounded-xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold mb-3">Costuri pe care să le verifici</h2>
          <p className="text-text-secondary leading-relaxed">Compară comisionul de cumpărare/vânzare, spreadul, conversia valutară, retragerile, inactivitatea, custodia, abonamentele pentru date live și costurile specifice produselor derivate.</p>
        </div>
        <div className="bg-black/20 border border-white/5 rounded-xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold mb-3">De ce „zero comision” nu înseamnă gratis</h2>
          <p className="text-text-secondary leading-relaxed">O platformă poate elimina comisionul explicit, dar poate monetiza prin spread, FX, dobânzi, împrumut de instrumente sau alte mecanisme. Citește pagina de taxe a brokerului.</p>
        </div>
        <div className="bg-black/20 border border-white/5 rounded-xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold mb-3">Pentru investitorii români</h2>
          <p className="text-text-secondary leading-relaxed">Ia în calcul și timpul de pregătire a declarației fiscale, exporturile disponibile și claritatea rapoartelor de dividende, câștiguri și pierderi. Timpul pierdut cu birocrația este și el un cost ascuns.</p>
        </div>
      </motion.div>

      <div className="flex justify-center gap-4 mb-12 flex-wrap">
        <Link href="/brokeri" className="btn-glow inline-flex px-6 py-3 bg-accent text-bg font-bold rounded-xl text-sm">
          Compară Comisioane Brokeri →
        </Link>
        <Link href="/cum-alegi-broker-romania" className="inline-flex px-6 py-3 bg-white/5 border border-border hover:border-text transition-colors text-text font-bold rounded-xl text-sm">
          Ghid: Cum alegi un broker
        </Link>
      </div>

      <section className="bg-black/40 border border-border rounded-lg p-5 text-xs text-text-muted leading-relaxed">
        <strong>Notă:</strong> materialul este educațional și informativ. Nu reprezintă recomandare personalizată de investiții, consultanță fiscală sau ofertă de cumpărare/vânzare.
      </section>
    </div>
  );
}

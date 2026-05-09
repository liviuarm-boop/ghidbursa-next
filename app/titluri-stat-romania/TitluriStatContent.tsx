"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AFFILIATE_LINKS } from "@/lib/constants";
import { LanguageNotice } from "@/components/ui/LanguageNotice";

export function TitluriStatContent() {
  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12 items-start pt-4">
        <main>
          <div className="flex items-center gap-2 text-xs text-text-muted mb-6">
            <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
            <span>›</span>
            <Link href="/ghiduri" className="hover:text-accent transition-colors">Ghiduri</Link>
            <span>›</span>
            <span className="text-text-secondary">Titluri de stat</span>
          </div>
          <LanguageNotice />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
            <span className="inline-block px-3 py-1 bg-gold-dim/10 border border-gold-border text-[11px] font-bold tracking-[0.12em] uppercase text-gold rounded-md mb-4">
              Titluri de stat
            </span>
            <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.1] tracking-[-0.01em] text-text mb-4">
              Titluri de stat România 2026: Fidelis, Tezaur, ce alegi?
            </h1>
            
            <div className="flex items-center gap-4 text-[13px] text-text-muted py-4 border-y border-border mb-8 flex-wrap">
              <span>Actualizat: Ianuarie 2026</span>
              <span className="w-1 h-1 rounded-full bg-border" />
              <span>10 min lectură</span>
            </div>

            <p className="text-lg text-text-secondary leading-relaxed">
              Statul Român oferă mai multe modalități prin care cetățenii pot împrumuta bani guvernului și câștiga dobândă. Cel mai cunoscut program este <strong>Fidelis</strong>, dar există și altele cu caracteristici diferite.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-12 text-text-secondary leading-relaxed">
            
            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-6">Tipuri de titluri de stat disponibile în România</h2>
              
              <div className="overflow-x-auto border border-border rounded-xl mb-6">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="bg-white/5 border-b border-border text-[11px] font-bold tracking-widest uppercase text-text-muted">
                      <th className="p-4">Program</th>
                      <th className="p-4">Dobândă</th>
                      <th className="p-4">Maturitate</th>
                      <th className="p-4">Unde cumperi</th>
                      <th className="p-4">BVB</th>
                      <th className="p-4">Impozit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-text-secondary">
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-text">Fidelis</td>
                      <td className="p-4 font-bold text-accent2">5.5-6.5% RON</td>
                      <td className="p-4">1, 3, 5 ani</td>
                      <td className="p-4">Broker/Bancă</td>
                      <td className="p-4 font-bold text-accent2">Da ✓</td>
                      <td className="p-4 font-bold text-accent2">0%</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-text">Tezaur</td>
                      <td className="p-4 font-bold text-accent2">5.0-6.0% RON</td>
                      <td className="p-4">1, 3 ani</td>
                      <td className="p-4">Poștă/Online</td>
                      <td className="p-4 font-bold text-[var(--color-red)]">Nu ✗</td>
                      <td className="p-4 font-bold text-accent2">0%</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-text">Obligațiuni instit.</td>
                      <td className="p-4">Variabil</td>
                      <td className="p-4">5-30 ani</td>
                      <td className="p-4">Broker</td>
                      <td className="p-4 font-bold text-accent2">Da ✓</td>
                      <td className="p-4">10%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-6">Fidelis — Programul principal pentru retail</h2>
              <p className="mb-4">Fidelis este programul de titluri de stat dedicate investitorilor individuali, emis de Ministerul Finanțelor de 2-3 ori pe an. Principalele avantaje: <strong>impozit 0%</strong>, tranzacționare pe BVB, accesibil prin brokeri.</p>
              <p className="mb-6">Perioadele de subscriere durează de obicei 10-14 zile. În afara perioadelor de subscriere, poți cumpăra Fidelis pe piața secundară BVB la prețul pieței — care poate fi diferit de valoarea nominală.</p>
              
              <div className="bg-accent-dim/10 border border-accent-border rounded-xl p-5 mb-8 text-sm">
                <strong className="text-text">Fidelis pe piața secundară:</strong> Poți cumpăra Fidelis și în afara perioadei de subscriere, direct pe BVB prin brokerul tău. Prețul variază față de 100 (valoarea nominală) — dacă dobânzile au crescut din momentul emisiunii, prețul Fidelis pe piață poate fi sub 100, oferind un randament mai bun decât dobânda nominală.
              </div>
            </section>

            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-6">Tezaur — Alternativa prin Poștă Română</h2>
              <p className="mb-6">Programul Tezaur este similar cu Fidelis dar se cumpără exclusiv prin <strong>Poșta Română</strong> sau online prin aplicația dedicată. Avantajele: accesibil fără cont de broker, procedură simplă. Dezavantajele: nu se poate vinde înainte de scadență (nu este tranzacționabil pe BVB).</p>
            </section>

            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-6">Care este mai bun — Fidelis sau Tezaur?</h2>
              
              <div className="overflow-x-auto border border-border rounded-xl mb-6">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="bg-white/5 border-b border-border text-[11px] font-bold tracking-widest uppercase text-text-muted">
                      <th className="p-4">Criteriu</th>
                      <th className="p-4">Fidelis</th>
                      <th className="p-4">Tezaur</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-text-secondary">
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Dobândă</td>
                      <td className="p-4">Similar sau ușor mai mare</td>
                      <td className="p-4">Similar</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Impozit</td>
                      <td className="p-4 font-bold text-accent2">0%</td>
                      <td className="p-4 font-bold text-accent2">0%</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Lichiditate</td>
                      <td className="p-4 font-bold text-accent2">Se vinde pe BVB oricând</td>
                      <td className="p-4 font-bold text-[var(--color-red)]">Blocat până la scadență</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Unde cumperi</td>
                      <td className="p-4">Broker sau bancă</td>
                      <td className="p-4 font-bold text-accent2">Poștă sau app (fără broker)</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Cine îl alege</td>
                      <td className="p-4">Investitorii cu cont broker</td>
                      <td className="p-4">Cei fără cont broker</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mb-8"><strong>Concluzia:</strong> Dacă ai deja cont la XTB sau Interactive Brokers, alege Fidelis — mai multă flexibilitate. Dacă nu ai cont de broker și nu vrei să deschizi unul, Tezaur este la fel de bun pentru sume pe care nu le vei lichida înainte de scadență.</p>
            </section>

            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-6">Riscurile titlurilor de stat</h2>
              <ul className="space-y-4 mb-6 ml-4">
                <li>• <strong>Risc de dobândă:</strong> Dacă BNR mărește dobânzile, titlurile tale cu dobândă fixă pierd din valoarea de piață (dacă le vinzi înainte de termen).</li>
                <li>• <strong>Risc de inflație:</strong> Dacă inflația depășește dobânda, câștigul real este negativ.</li>
                <li>• <strong>Risc de credit:</strong> Teoretic, statul poate da faliment — în practică, pentru România acest risc este minim.</li>
              </ul>
              
              <p className="mb-6"><strong>Concluzie:</strong> Titlurile de stat rămân cel mai sigur instrument de investiție în România, cu un randament net superior depozitelor bancare datorită impozitului 0%.</p>

              <div className="flex flex-col gap-3">
                <Link href="/fidelis-2025" className="text-accent font-bold hover:underline">→ Citește ghidul complet Fidelis 2026</Link>
                <Link href="/fidelis-vs-tezaur" className="text-accent font-bold hover:underline">→ Fidelis vs Tezaur (Ghid Scurt)</Link>
              </div>
            </section>
          </motion.div>
        </main>

        <aside className="hidden lg:flex flex-col gap-6 sticky top-[100px]">
          <div className="bg-bg-card border border-border rounded-2xl p-6">
            <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-text mb-4">Deschide cont broker</h4>
            <a href={AFFILIATE_LINKS.xtb.href} target="_blank" rel="nofollow noopener sponsored" className="btn-glow block w-full py-3 bg-accent text-bg font-bold rounded-xl text-center text-sm mb-3">
              XTB — 0% comision
            </a>
            <Link href="/xtb-review" className="block text-center w-full py-3 bg-white/5 border border-border hover:border-text transition-colors rounded-xl text-xs font-bold mb-3">
              Trading 212 — 0% fără limite
            </Link>
            <div className="text-[10px] text-text-muted text-center opacity-70">Investițiile implică riscuri.</div>
          </div>
          <div className="bg-bg-card border border-border rounded-2xl p-6">
            <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-text mb-4">Ghiduri conexe</h4>
            <ul className="space-y-3">
              <li><Link href="/cum-investesti-bvb" className="text-sm text-text-muted hover:text-accent transition-colors block">Cum investești la BVB</Link></li>
              <li><Link href="/fidelis-2025" className="text-sm text-text-muted hover:text-accent transition-colors block">Ghid Fidelis 2026</Link></li>
              <li><Link href="/etf-bet-romania" className="text-sm text-text-muted hover:text-accent transition-colors block">ETF BET România</Link></li>
              <li><Link href="/calendar-dividende" className="text-sm text-text-muted hover:text-accent transition-colors block">Top dividende BVB</Link></li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

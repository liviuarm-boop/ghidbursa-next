"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AFFILIATE_LINKS } from "@/lib/constants";
import { LanguageNotice } from "@/components/ui/LanguageNotice";

export function ImpozitActiuniContent() {
  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12 items-start pt-4">
        <main>
          <div className="flex items-center gap-2 text-xs text-text-muted mb-6">
            <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
            <span>›</span>
            <Link href="/ghiduri" className="hover:text-accent transition-colors">Ghiduri</Link>
            <span>›</span>
            <span className="text-text-secondary">Fiscalitate</span>
          </div>
          <LanguageNotice />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
            <span className="inline-block px-3 py-1 bg-gold-dim/10 border border-gold-border text-[11px] font-bold tracking-[0.12em] uppercase text-gold rounded-md mb-4">
              Fiscalitate
            </span>
            <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.1] tracking-[-0.01em] text-text mb-4">
              Impozit pe Acțiuni și Investiții România 2026 — Ghid Complet ANAF
            </h1>
            
            <div className="flex items-center gap-4 text-[13px] text-text-muted py-4 border-y border-border mb-8 flex-wrap">
              <span>Actualizat: Ianuarie 2026</span>
              <span className="w-1 h-1 rounded-full bg-border" />
              <span>10 min lectură</span>
              <span className="w-1 h-1 rounded-full bg-border" />
              <span>Legislație 2026 în vigoare</span>
            </div>

            <div className="bg-gold-dim/10 border border-gold-border rounded-2xl p-6 mb-12">
              <h3 className="font-bold text-gold text-sm mb-2">Atenție — disclaimer fiscal</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Legislația fiscală se modifică frecvent. Informațiile din acest ghid sunt orientative și nu constituie consultanță fiscală. Consultați un contabil autorizat pentru situații complexe sau sume mari.
              </p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-12 text-text-secondary leading-relaxed">
            
            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-6">Tipuri de venituri din investiții și cotele de impozit</h2>
              
              <div className="overflow-x-auto border border-border rounded-xl mb-6">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="bg-white/5 border-b border-border text-[11px] font-bold tracking-widest uppercase text-text-muted">
                      <th className="p-4">Tip venit</th>
                      <th className="p-4">Cotă impozit</th>
                      <th className="p-4">Cine reține</th>
                      <th className="p-4">Declarare ANAF</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-text-secondary">
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-text">Câștig vânzare acțiuni BVB</td>
                      <td className="p-4 font-bold text-gold">10%</td>
                      <td className="p-4">Tu (prin D212)</td>
                      <td className="p-4 font-bold text-[var(--color-red)]">Da — obligatoriu</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-text">Dividende companii românești</td>
                      <td className="p-4 font-bold text-gold">8%</td>
                      <td className="p-4 font-bold text-accent2">Compania (la sursă)</td>
                      <td className="p-4 text-accent2">Nu (reținut automat)</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-text">Câștig acțiuni internaționale</td>
                      <td className="p-4 font-bold text-gold">10%</td>
                      <td className="p-4">Tu (prin D212)</td>
                      <td className="p-4 font-bold text-[var(--color-red)]">Da — obligatoriu</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-text">Dobânzi depozite bancare</td>
                      <td className="p-4 font-bold text-gold">10%</td>
                      <td className="p-4 font-bold text-accent2">Banca (la sursă)</td>
                      <td className="p-4 text-accent2">Nu</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-text">Dobânzi Fidelis / Tezaur</td>
                      <td className="p-4 font-bold text-accent2">0%</td>
                      <td className="p-4">—</td>
                      <td className="p-4 text-accent2">Nu</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-text">Dobânzi obligațiuni corp.</td>
                      <td className="p-4 font-bold text-gold">10%</td>
                      <td className="p-4 font-bold text-accent2">Emitentul (la sursă)</td>
                      <td className="p-4 text-accent2">Nu</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-6">Calculul câștigului impozabil din acțiuni</h2>
              <p className="mb-4">Formula: <strong>Câștig net = Preț vânzare − Preț cumpărare − Comisioane</strong></p>
              <p className="mb-6">Dacă ai mai multe tranzacții pe același simbol, calculezi per lot (FIFO — First In, First Out): primele acțiuni cumpărate sunt considerate primele vândute. Pierderile dintr-o tranzacție compensează câștigurile din altele în cadrul aceluiași an fiscal.</p>
              
              <div className="overflow-x-auto border border-border rounded-xl mb-6">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="bg-white/5 border-b border-border text-[11px] font-bold tracking-widest uppercase text-text-muted">
                      <th className="p-4">Tranzacție</th>
                      <th className="p-4">Câștig/Pierdere</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-text-secondary">
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Lot 1: Cumpăr SNP la 0.50, vând la 0.62</td>
                      <td className="p-4 font-bold text-accent2">+117 RON</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Lot 2: Cumpăr TLV la 24, vând la 20</td>
                      <td className="p-4 font-bold text-[var(--color-red)]">−400 RON</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Lot 3: Cumpăr BRD la 14, vând la 17</td>
                      <td className="p-4 font-bold text-accent2">+295 RON</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02] bg-white/5">
                      <td className="p-4 font-bold text-text">Total câștig net compensat</td>
                      <td className="p-4 font-bold text-gold">+12 RON</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02] bg-white/5">
                      <td className="p-4 font-bold text-text">Impozit de plată (10%)</td>
                      <td className="p-4 font-bold text-gold">1.2 RON</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-6">CASS — Contribuția la sănătate</h2>
              <p className="mb-6">Dacă câștigurile nete anuale din investiții (acțiuni + dividende externe + dobânzi externe) depășesc 6 salarii minime brute, datorezi și CASS:</p>
              
              <div className="overflow-x-auto border border-border rounded-xl mb-6">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="bg-white/5 border-b border-border text-[11px] font-bold tracking-widest uppercase text-text-muted">
                      <th className="p-4">Câștig net total anual</th>
                      <th className="p-4">Bază de calcul CASS</th>
                      <th className="p-4">CASS (10%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-text-secondary">
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Sub ~21.000 RON</td>
                      <td className="p-4">Nu se aplică</td>
                      <td className="p-4 font-bold text-accent2">0 RON</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">21.000 – 42.000 RON</td>
                      <td className="p-4">6 salarii minime</td>
                      <td className="p-4">~2.100 RON</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">42.000 – 63.000 RON</td>
                      <td className="p-4">12 salarii minime</td>
                      <td className="p-4">~4.200 RON</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Peste 63.000 RON</td>
                      <td className="p-4">24 salarii minime</td>
                      <td className="p-4">~8.400 RON</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-accent-dim/10 border border-accent-border rounded-xl p-5 mb-8 text-sm">
                CASS se calculează pe o bază fixă (multipli de salariu minim), nu pe câștigul efectiv. Chiar dacă câștigul tău net e 22.000 RON, plătești CASS calculat la 6 salarii minime (~21.000 RON), nu la 22.000 RON.
              </div>
            </section>

            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-6">Cum optimizezi legal impozitul</h2>
              <ul className="space-y-4 mb-8">
                <li>• <strong>Investește în Fidelis</strong> — dobânzile sunt 100% scutite de impozit</li>
                <li>• <strong>Compensează pierderile</strong> — dacă ai investiții în pierdere la final de an, poți vinde pentru a compensa câștigurile din alte tranzacții</li>
                <li>• <strong>Nu depăși plafonul CASS</strong> — dacă câștigurile nete se apropie de 21.000 RON, evaluează cu un contabil dacă e mai avantajos să amâni unele vânzări pentru anul următor</li>
                <li>• <strong>Acțiuni internaționale prin brokeri din UE</strong> — impozitarea e aceeași, dar procedura poate diferi</li>
              </ul>

              <div className="flex flex-col gap-3">
                <Link href="/declaratie-d212-anaf" className="text-accent font-bold hover:underline">→ Cum completezi D212 pas cu pas</Link>
                <Link href="/deducere-fiscala-investitii-2026" className="text-gold font-bold hover:underline">→ 🆕 Deducere fiscală 400 EUR pentru investiții 2026</Link>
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
              <li><Link href="/fidelis-2025" className="text-sm text-text-muted hover:text-accent transition-colors block">Titluri de stat Fidelis</Link></li>
              <li><Link href="/etf-bet-romania" className="text-sm text-text-muted hover:text-accent transition-colors block">ETF BET România</Link></li>
              <li><Link href="/calendar-dividende" className="text-sm text-text-muted hover:text-accent transition-colors block">Top dividende BVB</Link></li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

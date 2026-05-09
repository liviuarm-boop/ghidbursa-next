"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AFFILIATE_LINKS } from "@/lib/constants";
import { LanguageNotice } from "@/components/ui/LanguageNotice";

export function EtfBetContent() {
  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12 items-start pt-4">
        <main>
          <div className="flex items-center gap-2 text-xs text-text-muted mb-6">
            <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
            <span>›</span>
            <span className="text-text-secondary">ETF-uri BVB</span>
          </div>
          <LanguageNotice />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
            <span className="inline-block px-3 py-1 bg-accent-dim/10 border border-accent-border text-[11px] font-bold tracking-[0.12em] uppercase text-accent rounded-md mb-4">
              ETF-uri BVB
            </span>
            <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.1] tracking-[-0.01em] text-text mb-4">
              Un singur ETF, toată bursa românească.
            </h1>
            
            <div className="flex items-center gap-4 text-[13px] text-text-muted py-4 border-y border-border mb-8 flex-wrap">
              <span>Actualizat: Ianuarie 2026</span>
              <span className="w-1 h-1 rounded-full bg-border" />
              <span>8 min lectură</span>
              <span className="w-1 h-1 rounded-full bg-border" />
              <span>Nivel: Începători și intermediari</span>
            </div>

            <div className="bg-green-dim/10 border border-green-border rounded-2xl p-6 mb-12">
              <h3 className="font-bold text-accent2 text-sm mb-2">✓ Rezumat rapid</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Un ETF BET cumpără automat acțiuni în toate cele 20 companii din indicele BET, proporțional cu ponderea lor. Tu cumperi un singur „titlu&rdquo; și ești diversificat instant. Cost total: 0.3-0.5% pe an față de 1.5-2% la fondurile mutuale.
              </p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-12 text-text-secondary leading-relaxed">
            
            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-4">Ce este un ETF și de ce ETF BET?</h2>
              <p className="mb-4">
                ETF (Exchange Traded Fund) este un fond de investiții care se tranzacționează la bursă exact ca o acțiune normală. Un ETF care „replicează&rdquo; indicele BET cumpără toate cele 20 de acțiuni din index în proporțiile lor exacte — și tu, cumpărând o singură unitate ETF, deții indirect o bucată din toate cele 20 companii.
              </p>
              <p>
                Alternativa — să cumperi individual acțiunile din BET — ar necesita 20 de tranzacții separate, comisioane mai mari și monitorizare constantă. ETF-ul face asta automat.
              </p>
            </section>

            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-6">ETF-urile disponibile pe BVB în 2026</h2>
              
              <div className="overflow-x-auto border border-border rounded-xl mb-6">
                <table className="w-full text-sm text-left whitespace-nowrap">
                  <thead>
                    <tr className="bg-white/5 border-b border-border text-[11px] font-bold tracking-widest uppercase text-text-muted">
                      <th className="p-4">ETF</th>
                      <th className="p-4">Simbol BVB</th>
                      <th className="p-4">Indice urmărit</th>
                      <th className="p-4">TER (cost/an)</th>
                      <th className="p-4">Dividende?</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-text-secondary">
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-text">ETF BET Patria</td>
                      <td className="p-4 font-bold text-accent2">TVBETETF</td>
                      <td className="p-4">BET (top 20)</td>
                      <td className="p-4 font-bold text-accent2">0.30%</td>
                      <td className="p-4">Da — anual</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-text">Erste Asset ETF</td>
                      <td className="p-4 font-bold text-text-muted">ETFBET</td>
                      <td className="p-4">BET</td>
                      <td className="p-4">0.50%</td>
                      <td className="p-4">Da</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-accent-dim/10 border border-accent-border rounded-xl p-5 mb-8 text-sm">
                <strong className="text-text">TER (Total Expense Ratio)</strong> este costul anual de administrare al fondului, dedus automat din valoarea unității ETF. La un TER de 0.30%, pentru 10.000 RON investiți, plătești doar 30 RON/an — mult mai puțin decât fondurile mutuale tradiționale (1.5-2%/an).
              </div>
            </section>

            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-6">ETF BET vs Acțiuni individuale</h2>
              
              <div className="overflow-x-auto border border-border rounded-xl mb-8">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="bg-white/5 border-b border-border text-[11px] font-bold tracking-widest uppercase text-text-muted">
                      <th className="p-4">Criteriu</th>
                      <th className="p-4 text-accent">ETF BET</th>
                      <th className="p-4">Acțiuni individuale</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-text-secondary">
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Diversificare</td>
                      <td className="p-4 font-bold text-accent2">Instantă — 20 companii</td>
                      <td className="p-4">Depinde de câte cumperi</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Timp necesar</td>
                      <td className="p-4 font-bold text-accent2">Minim — 1 tranzacție</td>
                      <td className="p-4">Mai mult — cercetare per companie</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Cost anual</td>
                      <td className="p-4 font-bold text-accent2">0.30% TER</td>
                      <td className="p-4">Doar comision tranzacție</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Potențial de depășit piața</td>
                      <td className="p-4 text-text-muted">Nu — urmărești exact piața</td>
                      <td className="p-4 font-bold text-accent2">Da — dacă alegi bine</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Potrivit pentru</td>
                      <td className="p-4 font-bold text-accent2">Oricine, mai ales începători</td>
                      <td className="p-4">Investitori cu timp de cercetare</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-6">Cum cumperi ETF BET pas cu pas</h2>
              <p className="mb-6">ETF BET se cumpără exact ca orice acțiune de pe BVB — ai nevoie de un cont la broker:</p>
              
              <div className="space-y-4">
                <div className="bg-bg-card border border-border rounded-xl p-6 flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-accent-dim/20 border border-accent/30 rounded-full flex items-center justify-center font-bold text-accent">1</div>
                  <div>
                    <h3 className="font-bold text-text mb-1">Deschide cont la broker</h3>
                    <p className="text-sm">XTB (comision 0%) sau Trading 212 permit cumpărarea ETF BET.</p>
                  </div>
                </div>
                <div className="bg-bg-card border border-border rounded-xl p-6 flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-accent-dim/20 border border-accent/30 rounded-full flex items-center justify-center font-bold text-accent">2</div>
                  <div>
                    <h3 className="font-bold text-text mb-1">Caută simbolul TVBETETF</h3>
                    <p className="text-sm">În platforma brokerului, caută &quot;TVBETETF&quot; sau &quot;ETF BET&quot;. Verifică că selectezi versiunea listată la BVB.</p>
                  </div>
                </div>
                <div className="bg-bg-card border border-border rounded-xl p-6 flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-accent-dim/20 border border-accent/30 rounded-full flex items-center justify-center font-bold text-accent">3</div>
                  <div>
                    <h3 className="font-bold text-text mb-1">Plasează ordinul</h3>
                    <p className="text-sm">Specifică suma sau numărul de unități dorit. Recomandăm ordine limitate (nu la piață) din cauza lichidității mai reduse.</p>
                  </div>
                </div>
                <div className="bg-bg-card border border-border rounded-xl p-6 flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-accent-dim/20 border border-accent/30 rounded-full flex items-center justify-center font-bold text-accent">4</div>
                  <div>
                    <h3 className="font-bold text-text mb-1">Monitorizează și reinvestește</h3>
                    <p className="text-sm">ETF-ul se gestionează singur — rebalansează automat când componența BET se schimbă. Tu nu faci nimic.</p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-6">Performanța istorică BET</h2>
              <p className="mb-4">Indicele BET a generat randamente semnificative în ultimii ani. Important: <strong>performanța trecută nu garantează rezultate viitoare</strong>.</p>
              <ul className="space-y-2 mb-6 ml-4">
                <li>• <strong>2023:</strong> BET +33% — unul din cele mai bune randamente din Europa</li>
                <li>• <strong>2022:</strong> BET −14% — influențat de război și inflație</li>
                <li>• <strong>2021:</strong> BET +35% — revenire post-pandemie</li>
                <li>• <strong>Medie anualizată 10 ani:</strong> ~12-15% (include dividende reinvestite)</li>
              </ul>
              
              <div className="bg-gold-dim/10 border border-gold-border rounded-xl p-5">
                <strong className="text-gold block mb-2 text-sm">ETF BET nu înseamnă randament garantat</strong>
                <p className="text-sm">BVB poate scădea și 30-40% în perioade de criză. Dacă investești pe termen scurt (sub 3-5 ani) și nu poți accepta pierderi temporare, consideră alternative mai sigure precum Fidelis.</p>
              </div>
            </section>
          </motion.div>
        </main>

        <aside className="hidden lg:flex flex-col gap-6 sticky top-[100px]">
          <div className="bg-bg-card border border-border rounded-2xl p-6">
            <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-text mb-4">Investește cu comision 0%</h4>
            <a href={AFFILIATE_LINKS.xtb.href} target="_blank" rel="nofollow noopener sponsored" className="btn-glow block w-full py-3 bg-accent text-bg font-bold rounded-xl text-center text-sm mb-3">
              Vezi platforma XTB →
            </a>
            <Link href="/xtb-review" className="block text-center w-full py-3 bg-white/5 border border-border hover:border-text transition-colors rounded-xl text-xs font-bold mb-3">
              Trading 212 — 0% fără limite
            </Link>
            <div className="text-[10px] text-text-muted text-center opacity-70">Investițiile implică riscuri. Nu constituie recomandare.</div>
          </div>
        </aside>
      </div>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AFFILIATE_LINKS } from "@/lib/constants";
import { LanguageNotice } from "@/components/ui/LanguageNotice";

export function Declaratie212Content() {
  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12 items-start pt-4">
        <main>
          <div className="flex items-center gap-2 text-xs text-text-muted mb-6">
            <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
            <span>›</span>
            <Link href="/ghiduri" className="hover:text-accent transition-colors">Ghiduri</Link>
            <span>›</span>
            <span className="text-text-secondary">Fiscalitate BVB</span>
          </div>
          <LanguageNotice />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
            <span className="inline-block px-3 py-1 bg-gold-dim/10 border border-gold-border text-[11px] font-bold tracking-[0.12em] uppercase text-gold rounded-md mb-4">
              Fiscalitate BVB
            </span>
            <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.1] tracking-[-0.01em] text-text mb-4">
              D212 ANAF: completat în 20 de minute, fără greșeli.
            </h1>
            
            <div className="flex items-center gap-4 text-[13px] text-text-muted py-4 border-y border-border mb-8 flex-wrap">
              <span>Actualizat: Ianuarie 2026</span>
              <span className="w-1 h-1 rounded-full bg-border" />
              <span>10 min lectură</span>
              <span className="w-1 h-1 rounded-full bg-border" />
              <span className="text-gold font-bold">Termen: 25 mai 2026</span>
            </div>

            <div className="bg-gold-dim/10 border border-gold-border rounded-2xl p-6 mb-12">
              <h3 className="font-bold text-gold text-sm mb-2">Termen limită: 25 mai 2026</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Câștigurile din tranzacționarea acțiunilor în anul precedent trebuie declarate prin Declarația Unică (D212) până pe <strong>25 mai 2026</strong>. Nedepunerea atrage penalități de 0.01% din impozitul datorat per zi de întârziere.
              </p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-12 text-text-secondary leading-relaxed">
            
            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-6">Cine trebuie să depună D212?</h2>
              <p className="mb-4">
                Trebuie să depui Declarația Unică dacă în anul precedent ai realizat <strong>câștiguri din vânzarea de acțiuni</strong> listate la BVB sau pe alte burse internaționale prin brokeri din România sau din afara ei.
              </p>
              <p className="mb-6">
                <strong>Nu trebuie să declari:</strong> Dividendele primite de la companii românești (impozitul de 8% este reținut la sursă de companie). Titlurile de stat Fidelis (scutite de impozit).
              </p>
              
              <div className="bg-accent-dim/10 border border-accent-border rounded-xl p-5 mb-8 text-sm">
                <strong className="text-text">Important:</strong> Brokerul NU reține și NU declară automat impozitul în locul tău (spre deosebire de dividende, în unele cazuri). Tu ești responsabil să calculezi câștigul net și să plătești impozitul.
              </div>
            </section>

            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-6">Cum calculezi câștigul impozabil</h2>
              <p className="mb-4">Formula simplă: <code className="bg-white/5 border border-white/10 px-2 py-1 rounded text-accent font-mono text-sm">Câștig net = Preț vânzare − Preț cumpărare − Comisioane broker</code></p>
              <p className="mb-6">
                Dacă ai cumpărat și vândut aceleași acțiuni de mai multe ori, calculezi câștigul/pierderea pentru fiecare tranzacție individual. Pierderile din unele tranzacții pot compensa câștigurile din altele — <strong>compensarea este permisă în cadrul aceluiași an fiscal</strong>.
              </p>
              
              <div className="overflow-x-auto border border-border rounded-xl mb-6">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="bg-white/5 border-b border-border text-[11px] font-bold tracking-widest uppercase text-text-muted">
                      <th className="p-4">Exemplu</th>
                      <th className="p-4">Valoare (RON)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-text-secondary">
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Cumpăr 1.000 acțiuni SNP la 0.55 RON</td>
                      <td className="p-4">550 RON</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Comision cumpărare (XTB 0.40%)</td>
                      <td className="p-4">2.20 RON</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Vând 1.000 acțiuni SNP la 0.62 RON</td>
                      <td className="p-4">620 RON</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Comision vânzare (XTB 0.40%)</td>
                      <td className="p-4">2.48 RON</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02] bg-white/5">
                      <td className="p-4 font-bold text-text">Câștig net</td>
                      <td className="p-4 font-bold text-accent2">65.32 RON</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02] bg-white/5">
                      <td className="p-4 font-bold text-text">Impozit (10% din câștig net)</td>
                      <td className="p-4 font-bold text-gold">6.53 RON</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-6">Cum completezi D212 online — pas cu pas</h2>
              
              <div className="space-y-4 mb-8">
                <div className="bg-bg-card border border-border rounded-xl p-6 flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-accent-dim/20 border border-accent/30 rounded-full flex items-center justify-center font-bold text-accent">1</div>
                  <div>
                    <h3 className="font-bold text-text mb-1">Accesează SPV ANAF</h3>
                    <p className="text-sm">Du-te la <strong>anaf.ro → Spațiu Privat Virtual (SPV)</strong>. Ai nevoie de certificat digital calificat sau de autentificare cu user și parolă SPV. Dacă nu ai cont SPV, îl creezi gratuit cu buletinul.</p>
                  </div>
                </div>
                
                <div className="bg-bg-card border border-border rounded-xl p-6 flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-accent-dim/20 border border-accent/30 rounded-full flex items-center justify-center font-bold text-accent">2</div>
                  <div>
                    <h3 className="font-bold text-text mb-1">Selectează &quot;Declarație Unică — 212&quot;</h3>
                    <p className="text-sm">În meniul SPV, mergi la <strong>Depunere declarații → Declarația Unică 212</strong>. Alege anul fiscal relevant.</p>
                  </div>
                </div>
                
                <div className="bg-bg-card border border-border rounded-xl p-6 flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-accent-dim/20 border border-accent/30 rounded-full flex items-center justify-center font-bold text-accent">3</div>
                  <div>
                    <h3 className="font-bold text-text mb-1">Completează secțiunea II — Venituri din investiții</h3>
                    <p className="text-sm">Găsești secțiunea dedicată câștigurilor din transferul de titluri de valoare. Completezi: <strong>câștig brut, pierderi compensate, câștig net, impozit de plată (10%)</strong>. Dacă ai și pierderi, le treci și se compensează automat.</p>
                  </div>
                </div>
                
                <div className="bg-bg-card border border-border rounded-xl p-6 flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-accent-dim/20 border border-accent/30 rounded-full flex items-center justify-center font-bold text-accent">4</div>
                  <div>
                    <h3 className="font-bold text-text mb-1">Verifică și trimite</h3>
                    <p className="text-sm">Verifică toate sumele, semnează electronic cu certificatul digital (sau automat din SPV) și transmite. Primești confirmare automată prin email cu număr de înregistrare.</p>
                  </div>
                </div>

                <div className="bg-bg-card border border-border rounded-xl p-6 flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-accent-dim/20 border border-accent/30 rounded-full flex items-center justify-center font-bold text-accent">5</div>
                  <div>
                    <h3 className="font-bold text-text mb-1">Plătește impozitul</h3>
                    <p className="text-sm">Impozitul calculat se plătește până pe <strong>25 mai</strong> — în SPV (Ghiseul.ro), prin internet banking sau la ghișeul ANAF. Codul IBAN pentru plată este specificat în nota de plată.</p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-6">CASS — Contribuția la sănătate</h2>
              <p className="mb-6">Pe lângă impozitul de 10%, dacă câștigurile tale nete din investiții depășesc <strong>6 salarii minime brute</strong> pe an, datorezi și CASS de 10% calculat la un plafon fix, nu la câștigul efectiv.</p>
              
              <div className="overflow-x-auto border border-border rounded-xl mb-6">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="bg-white/5 border-b border-border text-[11px] font-bold tracking-widest uppercase text-text-muted">
                      <th className="p-4">Câștig net total</th>
                      <th className="p-4">Bază CASS</th>
                      <th className="p-4">CASS datorat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-text-secondary">
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Sub ~21.000 RON</td>
                      <td className="p-4">—</td>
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

              <div className="bg-gold-dim/10 border border-gold-border rounded-xl p-5 mt-8">
                <strong className="text-gold block mb-2 text-sm">Consultați un contabil</strong>
                <p className="text-sm">Legislația fiscală se schimbă anual. Cifrele din acest ghid sunt orientative pentru 2026. Pentru situații complexe (tranzacții internaționale, mai mulți brokeri, câștiguri și pierderi mixte), consultați un contabil autorizat sau un expert fiscal.</p>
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
            <div className="text-[10px] text-text-muted text-center opacity-70">Investițiile implică riscuri.</div>
          </div>
          <div className="bg-bg-card border border-border rounded-2xl p-6">
            <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-text mb-4">Articole utile</h4>
            <ul className="space-y-3">
              <li><Link href="/fidelis-2025" className="text-sm text-text-muted hover:text-accent transition-colors block">Titluri de stat Fidelis</Link></li>
              <li><Link href="/cum-investesti-bvb" className="text-sm text-text-muted hover:text-accent transition-colors block">Cum investești la BVB</Link></li>
              <li><Link href="/impozit-actiuni-anaf" className="text-sm text-text-muted hover:text-accent transition-colors block">Impozit acțiuni ANAF</Link></li>
              <li><Link href="/calendar-dividende" className="text-sm text-text-muted hover:text-accent transition-colors block">Top dividende BVB</Link></li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

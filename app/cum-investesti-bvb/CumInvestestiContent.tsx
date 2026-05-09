"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { LanguageNotice } from "@/components/ui/LanguageNotice";

export function CumInvestestiContent() {
  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12 items-start pt-4">
        <main>
          <div className="flex items-center gap-2 text-xs text-text-muted mb-6">
            <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
            <span>›</span>
            <Link href="/ghiduri" className="hover:text-accent transition-colors">Ghiduri</Link>
            <span>›</span>
            <span className="text-text-secondary">Cum investești la BVB</span>
          </div>
          <LanguageNotice />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
            <span className="inline-block px-3 py-1 bg-accent-dim/10 border border-accent-border text-[11px] font-bold tracking-[0.12em] uppercase text-accent rounded-md mb-4">
              Ghid complet pentru începători
            </span>
            <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.1] tracking-[-0.01em] text-text mb-4">
              De la zero la primul cont în 30 de minute.
            </h1>
            
            <div className="flex items-center gap-4 text-[13px] text-text-muted py-4 border-y border-border mb-8 flex-wrap">
              <span>Actualizat: Ianuarie 2026</span>
              <span className="w-1 h-1 rounded-full bg-border" />
              <span>15 min lectură</span>
              <span className="w-1 h-1 rounded-full bg-border" />
              <span>Nivel: Începător</span>
            </div>

            <div className="bg-green-dim/10 border border-green-border rounded-2xl p-6 mb-12">
              <h3 className="font-bold text-accent2 text-sm mb-2">✓ Ce vei ști după ce citești acest ghid</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Cum funcționează BVB, cum alegi brokerul potrivit, cum deschizi un cont și plasezi primul ordin, cum funcționează impozitarea câștigurilor și ce strategii de bază funcționează pentru investitorii la început de drum.
              </p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-12 text-text-secondary leading-relaxed">
            
            <section id="ce-este">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-4">Ce este BVB și de ce să investești acolo?</h2>
              <p className="mb-4">
                Bursa de Valori București (BVB) este piața de capital a României — locul unde companiile românești își listează acțiunile și unde oricine poate deveni coproprietar al unor afaceri reale.
              </p>
              <p className="mb-4">
                Când cumperi o acțiune la Petrom, Banca Transilvania sau Hidroelectrica, devii efectiv <strong>proprietar a unei mici fracțiuni</strong> din acea companie. Dacă afacerea merge bine, valoarea acțiunii crește și primești dividende. Dacă merge prost, valoarea scade.
              </p>
              <p className="mb-6">
                BVB a crescut semnificativ în ultimii ani. <strong>Indicele BET</strong> (care urmărește cele mai lichide 20 de companii) a înregistrat randamente excelente, depășind cu mult dobânzile bancare.
              </p>
              <div className="bg-accent-dim/10 border border-accent-border rounded-xl p-5 mb-8">
                <p className="text-sm"><strong className="text-text">De ce BVB față de burse internaționale?</strong> BVB oferă câteva avantaje unice pentru investitorul român: dividende mari (unele companii plătesc 5-10% din valoarea acțiunii anual), companii pe care le cunoști (Petrom, BRD, Hidroelectrica), tranzacționare în RON fără risc valutar și acces la titluri de stat Fidelis.</p>
              </div>
            </section>

            <section id="pasi">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-8">Cei 5 pași pentru a investi la BVB</h2>
              
              <div className="relative border-l-2 border-accent/30 pl-8 space-y-8 mb-8 ml-4">
                <div className="relative">
                  <div className="absolute -left-[49px] top-0 w-10 h-10 bg-bg-card border-2 border-accent rounded-full flex items-center justify-center font-[family-name:var(--font-display)] font-bold text-accent">1</div>
                  <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent-border transition-colors">
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-text mb-3">Alege un broker autorizat</h3>
                    <p className="text-sm">Brokerul este intermediarul care execută ordinele tale la bursă. <strong>Nu poți cumpăra acțiuni direct de pe BVB</strong> — ai nevoie de un broker autorizat. Cele mai bune opțiuni sunt XTB (comision 0%, acces BVB și piețe globale) și Trading 212 (0% fără plafon, acțiuni fracționate de la 1 EUR). Comparația detaliată o găsești <Link href="/xtb-vs-trading212" className="text-accent hover:underline">aici</Link>.</p>
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute -left-[49px] top-0 w-10 h-10 bg-bg-card border-2 border-accent rounded-full flex items-center justify-center font-[family-name:var(--font-display)] font-bold text-accent">2</div>
                  <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent-border transition-colors">
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-text mb-3">Deschide contul și verifică-ți identitatea</h3>
                    <p className="text-sm">Procesul este 100% online la toți brokerii majori. Ai nevoie de: <strong>carte de identitate sau pașaport</strong>, un selfie (pentru verificare), adresă de email și număr de telefon. Durează 10-15 minute să completezi formularul. Activarea contului durează 1-3 zile lucrătoare. Vei completa și un chestionar despre experiența ta financiară — aceasta e cerință legală UE, răspunde sincer.</p>
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute -left-[49px] top-0 w-10 h-10 bg-bg-card border-2 border-accent rounded-full flex items-center justify-center font-[family-name:var(--font-display)] font-bold text-accent">3</div>
                  <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent-border transition-colors">
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-text mb-3">Depune fonduri în cont</h3>
                    <p className="text-sm">Poți depune prin <strong>transfer bancar (recomandat, gratuit)</strong> sau cu cardul (rapid, posibil comision mic). Nu există un minim obligatoriu la XTB sau Trading 212 — poți începe cu oricât. Recomandarea noastră: nu investi mai mult decât îți permiți să pierzi complet, mai ales la început. O sumă de 500-1000 RON este suficientă pentru a începe și a înțelege cum funcționează.</p>
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute -left-[49px] top-0 w-10 h-10 bg-bg-card border-2 border-accent rounded-full flex items-center justify-center font-[family-name:var(--font-display)] font-bold text-accent">4</div>
                  <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent-border transition-colors">
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-text mb-3">Cercetează și alege companiile</h3>
                    <p className="text-sm">Înainte de a cumpăra orice acțiune, înțelege ce cumperi. Citește rapoartele anuale ale companiei, uită-te la evoluția istorică a prețului și a dividendelor. Începe cu companii mari, cunoscute și lichide — din indicele BET: <strong>Petrom (SNP), Banca Transilvania (TLV), Hidroelectrica (H2O), BRD</strong>. Evită companiile mici și nelichide la început.</p>
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute -left-[49px] top-0 w-10 h-10 bg-bg-card border-2 border-accent rounded-full flex items-center justify-center font-[family-name:var(--font-display)] font-bold text-accent">5</div>
                  <div className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent-border transition-colors">
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-text mb-3">Plasează primul ordin</h3>
                    <p className="text-sm">În platforma brokerului, caută simbolul acțiunii (ex: SNP pentru Petrom), selectează cantitatea de acțiuni, alege tipul de ordin (<strong>Ordin la piață</strong> = cumperi la prețul curent, <strong>Ordin limitat</strong> = specifici prețul maxim pe care ești dispus să-l plătești). Confirmă ordinul și felicitări — ești acum acționar!</p>
                  </div>
                </div>
              </div>
            </section>

            <section id="ce-cumperi">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-6">Ce acțiuni să cumperi — Ghid pentru începători</h2>
              <p className="mb-6">Aceasta este întrebarea pe care o pune orice începător și la care nimeni nu poate da un răspuns garantat. Ce putem oferi sunt principii care funcționează pe termen lung:</p>
              
              <h3 className="font-bold text-text text-lg mb-2">Acțiunile din indicele BET — Punctul de plecare logic</h3>
              <p className="mb-6">BET include cele mai lichide și mai mari 20 de companii de pe BVB. Dacă nu știi de unde să începi, companiile din BET sunt o alegere sigură ca punct de plecare. Sunt mai puțin volatile decât companiile mici, au rapoarte financiare detaliate și sunt urmărite de analiști.</p>
              
              <h3 className="font-bold text-text text-lg mb-2">Alternativa simplistă — ETF BET</h3>
              <p className="mb-6">Dacă nu vrei să alegi companii individuale, <strong>ETF BET Patria</strong> (simbol TVBETETF la BVB) investește automat în toate companiile din indicele BET, proporțional cu ponderea lor. Cumperi o singură „acțiune&rdquo; și ai automat expunere la toate companiile mari din România. Este cea mai simplă și mai diversificată modalitate de a investi pe BVB.</p>
              
              <div className="bg-gold-dim/10 border border-gold-border rounded-xl p-6 mb-8">
                <h4 className="font-bold text-gold mb-3 text-sm">Sfaturi pentru evitarea greșelilor clasice</h4>
                <ul className="text-sm space-y-2 text-text-secondary">
                  <li>• Nu investi toți banii dintr-o dată — investiția lunară constantă (DCA) funcționează mai bine.</li>
                  <li>• Nu vinde în panică când piața scade — scăderile sunt normale pe termen lung.</li>
                  <li>• Nu urma sfaturile de pe rețelele sociale fără să verifici tu însuți informațiile.</li>
                  <li>• Nu investi bani de care ai nevoie în 1-2 ani.</li>
                </ul>
              </div>
            </section>

            <section id="impozitare">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-6">Impozitarea câștigurilor din acțiuni în România</h2>
              <p className="mb-6">Câștigurile din investiții la bursă sunt impozabile în România. Iată ce trebuie să știi:</p>
              
              <div className="overflow-x-auto border border-border rounded-xl mb-6">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="bg-white/5 border-b border-border text-[11px] font-bold tracking-widest uppercase text-text-muted">
                      <th className="p-4">Tip venit</th>
                      <th className="p-4">Cotă impozit</th>
                      <th className="p-4">CASS (Sănătate)</th>
                      <th className="p-4">Observații</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-text-secondary">
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-text">Câștig vânzare acțiuni</td>
                      <td className="p-4 text-[var(--color-red)] font-bold">10%</td>
                      <td className="p-4">10% (dacă &gt; 6 salarii)</td>
                      <td className="p-4">Din profit net</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-text">Dividende primite</td>
                      <td className="p-4 text-[var(--color-red)] font-bold">8%</td>
                      <td className="p-4">Nu</td>
                      <td className="p-4">Reținut la sursă</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-text">Dobânzi (obligațiuni)</td>
                      <td className="p-4 text-[var(--color-red)] font-bold">10%</td>
                      <td className="p-4">Nu</td>
                      <td className="p-4">Reținut la sursă</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-text">Titluri Fidelis</td>
                      <td className="p-4 text-accent2 font-bold">0%</td>
                      <td className="p-4">Nu</td>
                      <td className="p-4">Scutite prin lege</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-accent-dim/10 border border-accent-border rounded-xl p-5 mb-8 text-sm">
                <strong className="text-text">Declararea câștigurilor:</strong> Câștigurile din acțiuni se declară la ANAF până pe 25 mai a anului următor, prin formularul D212 (Declarația Unică). Dividendele de la companii românești sunt deja impozitate la sursă (8%), deci nu le mai declari separat (decât pt CASS).
              </div>
            </section>

            <section id="strategie">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-6">Strategii simple care funcționează</h2>
              
              <div className="space-y-6">
                <div className="bg-bg-card border border-border rounded-xl p-6">
                  <h3 className="font-bold text-text text-lg mb-2">1. Dollar Cost Averaging (DCA) — Investiție lunară constantă</h3>
                  <p className="text-sm">Investești o sumă fixă în aceleași acțiuni sau ETF-uri în fiecare lună, indiferent de prețul curent. Când piața e sus, cumperi mai puține. Când e jos, cumperi mai multe. Pe termen lung, costul mediu devine foarte favorabil.</p>
                </div>
                
                <div className="bg-bg-card border border-border rounded-xl p-6">
                  <h3 className="font-bold text-text text-lg mb-2">2. Portofoliu de dividende — Venit pasiv real</h3>
                  <p className="text-sm">Investești în companiile BVB care plătesc dividende mari și constante. Obiectivul nu e să vinzi acțiunile ci să colectezi dividendele anual (ex: Petrom, Transgaz, Transelectrica).</p>
                </div>

                <div className="bg-bg-card border border-border rounded-xl p-6">
                  <h3 className="font-bold text-text text-lg mb-2">3. Combinat BVB + Titluri de stat</h3>
                  <p className="text-sm">O strategie conservatoare: 50-60% din capital în acțiuni BVB diversificate, 40-50% în titluri de stat Fidelis. Risc moderat, randament decent, dormit liniștit.</p>
                </div>
              </div>
            </section>
          </motion.div>
        </main>

        <aside className="hidden lg:flex flex-col gap-6 sticky top-[100px]">
          <div className="bg-bg-card border border-border rounded-2xl p-6">
            <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-text mb-4 uppercase tracking-wider text-text-muted">Cuprins</h4>
            <ul className="space-y-3">
              <li><a href="#ce-este" className="text-sm text-text-muted hover:text-accent transition-colors block">Ce este BVB?</a></li>
              <li><a href="#pasi" className="text-sm text-text-muted hover:text-accent transition-colors block">Cei 5 pași</a></li>
              <li><a href="#ce-cumperi" className="text-sm text-text-muted hover:text-accent transition-colors block">Ce acțiuni să cumperi</a></li>
              <li><a href="#impozitare" className="text-sm text-text-muted hover:text-accent transition-colors block">Impozitare</a></li>
              <li><a href="#strategie" className="text-sm text-text-muted hover:text-accent transition-colors block">Strategii simple</a></li>
            </ul>
          </div>

          <div className="bg-bg-card border border-border rounded-2xl p-6">
            <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-text mb-4">Brokeri recomandați</h4>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center border-b border-border pb-3">
                <div>
                  <div className="font-bold text-sm text-text">XTB</div>
                  <div className="text-[11px] text-text-muted">0% comision acțiuni</div>
                </div>
                <div className="font-[family-name:var(--font-display)] font-bold text-accent">9.4</div>
              </div>
              <div className="flex justify-between items-center pb-2">
                <div>
                  <div className="font-bold text-sm text-text">Trading 212</div>
                  <div className="text-[11px] text-text-muted">BVB complet + Fidelis</div>
                </div>
                <div className="font-[family-name:var(--font-display)] font-bold text-text">8.6</div>
              </div>
            </div>
            <Link href="/xtb-vs-trading212" className="block text-center w-full py-3 bg-white/5 border border-border hover:border-text transition-colors rounded-xl text-xs font-bold">
              Compară brokeri complet →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { LanguageNotice } from "@/components/ui/LanguageNotice";

export function PortofoliuContent() {
  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
          <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
          <span>›</span>
          <Link href="/ghiduri" className="hover:text-accent transition-colors">Ghiduri</Link>
          <span>›</span>
          <span className="text-text-secondary">Portofoliu pentru începători</span>
        </div>
        <LanguageNotice />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <span className="inline-block px-3 py-1 bg-green-dim/10 border border-green-border text-[11px] font-bold tracking-[0.12em] uppercase text-accent2 rounded-md mb-4">
            Portofoliu pentru Începători
          </span>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,42px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-text mb-4">
            3 portofolii pentru start. Alege ce ți se potrivește.
          </h1>
          
          <div className="flex items-center gap-4 text-[13px] text-text-muted py-4 border-y border-border mb-8 flex-wrap">
            <span>Actualizat: Ianuarie 2026</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span>12 min citire</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span>Nivel: Începători</span>
          </div>

          <div className="bg-green-dim/10 border border-green-border rounded-2xl p-6 mb-12">
            <h3 className="font-bold text-accent2 text-sm mb-3 flex items-center gap-2">
              <ShieldCheck size={18} /> Ce găsești în acest ghid
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              3 portofolii model concrete pentru investitorii români la început de drum — conservator (risc mic), echilibrat (risc mediu) și de creștere (risc ridicat). Fiecare cu alocări exacte, produse concrete disponibile în România și suma minimă de start.
            </p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-12">
          
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold mb-6">Înainte de orice: Cele 3 reguli de bază</h2>
            <ul className="space-y-4 text-text-secondary">
              <li className="flex gap-3"><span className="text-accent mt-1">1.</span> <span><strong>Nu investi bani de urgență.</strong> Menține un fond de urgență de 3-6 luni de cheltuieli în cont curent sau depozit bancar înainte de a investi orice sumă.</span></li>
              <li className="flex gap-3"><span className="text-accent mt-1">2.</span> <span><strong>Nu investi bani de care ai nevoie în 1-2 ani.</strong> Piața poate scădea 30-40% în perioade de criză. Dacă ai nevoie de bani în curând, nu îi pune la bursă.</span></li>
              <li className="flex gap-3"><span className="text-accent mt-1">3.</span> <span><strong>Investește lunar, constant.</strong> Strategia DCA (sume fixe lunar) bate încercarea de a „nimeri&rdquo; momentul perfect de intrare pe piață.</span></li>
            </ul>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold mb-8">Cele 3 portofolii model</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Portofoliu Conservator */}
              <div className="premium-card p-6 flex flex-col border-t-2 border-t-accent2">
                <div className="mb-4">
                  <span className="inline-block px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-accent2 bg-accent2/10 rounded">Conservator</span>
                </div>
                <h3 className="font-[family-name:var(--font-display)] font-bold text-lg mb-1">Portofoliu Sigur</h3>
                <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-accent2 mb-4">500+ RON</div>
                <p className="text-xs text-text-muted mb-6 leading-relaxed flex-1">
                  Potrivit dacă: ești la primul contact cu investițiile sau nu tolerezi pierderi temporare.
                </p>
                
                <div className="space-y-3 mb-6">
                  <div>
                    <div className="flex justify-between text-xs mb-1.5"><span className="text-text-muted">Titluri Fidelis RON</span><span className="font-bold text-text">50%</span></div>
                    <div className="h-1.5 bg-border rounded-full overflow-hidden"><div className="h-full bg-accent2 w-[50%]" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1.5"><span className="text-text-muted">Depozit bancar</span><span className="font-bold text-text">30%</span></div>
                    <div className="h-1.5 bg-border rounded-full overflow-hidden"><div className="h-full bg-text-muted w-[30%]" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1.5"><span className="text-text-muted">ETF BET</span><span className="font-bold text-text">20%</span></div>
                    <div className="h-1.5 bg-border rounded-full overflow-hidden"><div className="h-full bg-accent w-[20%]" /></div>
                  </div>
                </div>
                <p className="text-[11px] text-text-muted text-center pt-4 border-t border-border">Randament estimat: 5-7%/an</p>
              </div>

              {/* Portofoliu Echilibrat */}
              <div className="premium-card p-6 flex flex-col border-t-2 border-t-accent">
                <div className="mb-4">
                  <span className="inline-block px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-accent bg-accent/10 rounded">Echilibrat</span>
                </div>
                <h3 className="font-[family-name:var(--font-display)] font-bold text-lg mb-1">Portofoliu Balansat</h3>
                <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-accent mb-4">2.000+ RON</div>
                <p className="text-xs text-text-muted mb-6 leading-relaxed flex-1">
                  Potrivit dacă: poți accepta fluctuații de ±20% pe termen scurt în schimbul unor randamente mai bune.
                </p>
                
                <div className="space-y-3 mb-6">
                  <div>
                    <div className="flex justify-between text-xs mb-1.5"><span className="text-text-muted">ETF BET</span><span className="font-bold text-text">35%</span></div>
                    <div className="h-1.5 bg-border rounded-full overflow-hidden"><div className="h-full bg-accent w-[35%]" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1.5"><span className="text-text-muted">Titluri Fidelis RON</span><span className="font-bold text-text">30%</span></div>
                    <div className="h-1.5 bg-border rounded-full overflow-hidden"><div className="h-full bg-accent2 w-[30%]" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1.5"><span className="text-text-muted">Acțiuni BVB</span><span className="font-bold text-text">25%</span></div>
                    <div className="h-1.5 bg-border rounded-full overflow-hidden"><div className="h-full bg-gold w-[25%]" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1.5"><span className="text-text-muted">ETF global (S&P 500)</span><span className="font-bold text-text">10%</span></div>
                    <div className="h-1.5 bg-border rounded-full overflow-hidden"><div className="h-full bg-purple w-[10%]" /></div>
                  </div>
                </div>
                <p className="text-[11px] text-text-muted text-center pt-4 border-t border-border">Randament estimat: 8-12%/an</p>
              </div>

              {/* Portofoliu Agresiv */}
              <div className="premium-card p-6 flex flex-col border-t-2 border-t-gold">
                <div className="mb-4">
                  <span className="inline-block px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gold bg-gold/10 rounded">Creștere</span>
                </div>
                <h3 className="font-[family-name:var(--font-display)] font-bold text-lg mb-1">Portofoliu Agresiv</h3>
                <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-gold mb-4">5.000+ RON</div>
                <p className="text-xs text-text-muted mb-6 leading-relaxed flex-1">
                  Potrivit dacă: ai orizont de 7+ ani și poți tolera scăderi de 30-40% fără a vinde în panică.
                </p>
                
                <div className="space-y-3 mb-6">
                  <div>
                    <div className="flex justify-between text-xs mb-1.5"><span className="text-text-muted">Acțiuni BVB individual</span><span className="font-bold text-text">40%</span></div>
                    <div className="h-1.5 bg-border rounded-full overflow-hidden"><div className="h-full bg-gold w-[40%]" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1.5"><span className="text-text-muted">ETF global (MSCI World)</span><span className="font-bold text-text">35%</span></div>
                    <div className="h-1.5 bg-border rounded-full overflow-hidden"><div className="h-full bg-purple w-[35%]" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1.5"><span className="text-text-muted">ETF BET</span><span className="font-bold text-text">15%</span></div>
                    <div className="h-1.5 bg-border rounded-full overflow-hidden"><div className="h-full bg-accent w-[15%]" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1.5"><span className="text-text-muted">Titluri Fidelis</span><span className="font-bold text-text">10%</span></div>
                    <div className="h-1.5 bg-border rounded-full overflow-hidden"><div className="h-full bg-accent2 w-[10%]" /></div>
                  </div>
                </div>
                <p className="text-[11px] text-text-muted text-center pt-4 border-t border-border">Randament estimat: 12-18%/an</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold mb-4">Acțiunile BVB recomandate pentru portofoliul echilibrat</h2>
            <p className="text-text-secondary leading-relaxed mb-6">
              Dacă alegi portofoliul echilibrat și vrei să selectezi acțiuni individuale BVB (25% din portofoliu), un mix diversificat ar putea arăta astfel:
            </p>
            <ul className="space-y-4 text-text-secondary mb-6">
              <li className="flex gap-3"><span className="text-accent mt-1">→</span> <span><strong>SNP (OMV Petrom)</strong> — expunere energie, dividende mari, cea mai lichidă acțiune BVB</span></li>
              <li className="flex gap-3"><span className="text-accent mt-1">→</span> <span><strong>TLV (Banca Transilvania)</strong> — banking, creștere constantă, dividend regulat</span></li>
              <li className="flex gap-3"><span className="text-accent mt-1">→</span> <span><strong>TGN sau TEL (Transgaz/Transelectrica)</strong> — utilități, dividende mari și stabile</span></li>
              <li className="flex gap-3"><span className="text-accent mt-1">→</span> <span><strong>H2O (Hidroelectrica)</strong> — energie regenerabilă, companie de stat solidă</span></li>
            </ul>
            
            <div className="bg-accent-dim/30 border border-accent-border/30 rounded-xl p-5 text-sm text-text-secondary">
              <span className="font-bold text-text">Sfat:</span> Nu pune mai mult de 20-25% din portofoliu în orice companie singulară. Dacă SNP reprezintă 25% din portofoliu și scade 40%, portofoliul tău total scade cu doar 10%. Diversificarea protejează.
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold mb-8">Planul lunar — Ce faci în primele 12 luni</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { m: "Luna 1", t: "Deschide cont", d: "XTB sau Trading 212. Depune suma inițială." },
                { m: "Luna 1-2", t: "Exersează demo", d: "Exersează 2-4 săptămâni cu bani virtuali." },
                { m: "Luna 2", t: "Prima achiziție", d: "Cumpără ETF BET sau Fidelis." },
                { m: "Lunar", t: "Investiție DCA", d: "Aceeași sumă în fiecare lună, constant." },
                { m: "Trim. 1", t: "Citește rapoarte", d: "Urmărește rapoartele trimestriale." },
                { m: "Trim. 2", t: "Rebalansare", d: "Verifică dacă alocările s-au schimbat." },
                { m: "Luna 5", t: "Colectezi dividende", d: "Reinvestește dividendele primite." },
                { m: "An 1 final", t: "Declară la ANAF", d: "Declarația Unică D212 până pe 25 mai." },
              ].map((item, i) => (
                <div key={i} className="bg-bg-card border border-border rounded-xl p-5 text-center">
                  <div className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-2">{item.m}</div>
                  <div className="font-[family-name:var(--font-display)] font-bold text-sm text-text mb-2">{item.t}</div>
                  <div className="text-xs text-text-muted leading-relaxed">{item.d}</div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold mb-6">Greșelile clasice ale începătorilor</h2>
            <ul className="space-y-4 text-text-secondary">
              <li className="flex gap-3"><span className="text-red font-bold mt-1">✕</span> <span><strong>Vânzarea în panică la prima scădere</strong> — piața scade periodic. Este normal. Scăderile sunt temporare, vânzarea înregistrează pierderi permanent.</span></li>
              <li className="flex gap-3"><span className="text-red font-bold mt-1">✕</span> <span><strong>Concentrarea pe o singură acțiune</strong> — „am auzit că X e bun&rdquo; nu înseamnă că 100% din bani trebuie să fie acolo.</span></li>
              <li className="flex gap-3"><span className="text-red font-bold mt-1">✕</span> <span><strong>Urmărirea zilnică obsesivă a prețurilor</strong> — dacă investești pe termen lung, prețul de azi nu contează. Verifică lunar.</span></li>
              <li className="flex gap-3"><span className="text-red font-bold mt-1">✕</span> <span><strong>Ignorarea impozitelor și comisioanelor</strong> — calculează întotdeauna randamentul net, nu brut.</span></li>
            </ul>
          </section>

          <div className="bg-gradient-to-br from-bg-card to-bg border border-border rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 mt-16">
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold mb-2">Gata să construiești primul portofoliu?</h3>
              <p className="text-text-secondary text-sm">Accesează XTB cu comision 0% și începe cu contul demo gratuit.</p>
            </div>
            <div className="flex gap-4 shrink-0">
              <Link href="/xtb-review" className="btn-glow inline-flex items-center px-6 py-3 bg-accent text-bg font-bold rounded-xl text-sm transition-opacity hover:opacity-90">
                Vezi platforma XTB →
              </Link>
              <Link href="/brokeri" className="inline-flex items-center px-6 py-3 border border-border text-text font-bold rounded-xl text-sm hover:border-text transition-colors">
                Compară brokeri
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

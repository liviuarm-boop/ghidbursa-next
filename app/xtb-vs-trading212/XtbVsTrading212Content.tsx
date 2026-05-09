"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { LanguageNotice } from "@/components/ui/LanguageNotice";
import { AFFILIATE_LINKS } from "@/lib/constants";

export function XtbVsTrading212Content() {
  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20 max-w-4xl mx-auto">
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
        <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
        <span>›</span>
        <Link href="/brokeri" className="hover:text-accent transition-colors">Comparații</Link>
        <span>›</span>
        <span className="text-text-secondary">XTB vs Trading 212</span>
      </div>
      <LanguageNotice />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
        <span className="inline-block px-3 py-1 bg-accent-dim/10 border border-accent-border text-[11px] font-bold tracking-[0.12em] uppercase text-accent rounded-md mb-4">
          Comparație Brokeri
        </span>
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.1] tracking-[-0.01em] text-text mb-4">
          XTB vs Trading 212: care e mai bun pentru tine?
        </h1>
        
        <div className="flex items-center gap-4 text-[13px] text-text-muted py-4 border-y border-border mb-8 flex-wrap">
          <span>Actualizat: Ianuarie 2026</span>
          <span className="w-1 h-1 rounded-full bg-border" />
          <span>8 min lectură</span>
          <span className="w-1 h-1 rounded-full bg-border" />
          <span>Testat de echipa GhidBursa</span>
        </div>
      </motion.div>

      {/* VS HEADER */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 items-center mb-16">
        <div className="bg-accent-dim/10 border border-accent-border rounded-2xl p-8 text-center premium-card">
          <div className="font-[family-name:var(--font-display)] text-2xl font-bold mb-2">XTB</div>
          <div className="font-[family-name:var(--font-display)] text-5xl font-extrabold bg-gradient-to-br from-accent to-accent2 bg-clip-text text-transparent">9.4</div>
          <div className="text-xs text-text-muted mt-2 mb-4">Scor GhidBursa</div>
          <div className="inline-block text-[11px] font-bold tracking-widest uppercase px-3 py-1 rounded bg-accent-dim/30 text-accent border border-accent/20">🏆 Câștigător general</div>
        </div>
        
        <div className="font-[family-name:var(--font-display)] text-3xl font-bold text-text-muted text-center">VS</div>
        
        <div className="bg-bg-card border border-border rounded-2xl p-8 text-center hover:border-accent-border transition-colors">
          <div className="font-[family-name:var(--font-display)] text-2xl font-bold mb-2">Trading 212</div>
          <div className="font-[family-name:var(--font-display)] text-5xl font-extrabold text-text">8.8</div>
          <div className="text-xs text-text-muted mt-2 mb-4">Scor GhidBursa</div>
          <div className="inline-block text-[11px] font-bold tracking-widest uppercase px-3 py-1 rounded bg-green-dim/20 text-accent2 border border-accent2/20">✓ BVB Complet</div>
        </div>
      </motion.div>

      {/* QUICK VERDICT */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-green-dim/10 border border-green-border rounded-2xl p-6 md:p-8 mb-16">
        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-accent2 mb-6">✓ Răspuns rapid — fără să citești tot articolul</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-black/20 rounded-xl p-5">
            <div className="text-xs font-bold tracking-widest uppercase text-text-muted mb-2">Alege XTB dacă...</div>
            <div className="text-sm leading-relaxed">Vrei comision 0% la acțiuni internaționale + BVB, platformă modernă și investești mai puțin de €100k/lună</div>
          </div>
          <div className="bg-black/20 rounded-xl p-5">
            <div className="text-xs font-bold tracking-widest uppercase text-text-muted mb-2">Alege Trading 212 dacă...</div>
            <div className="text-sm leading-relaxed">Vrei acces la TOATE companiile BVB (inclusiv AeRO), titluri de stat Fidelis și preferi un broker cu acces facil.</div>
          </div>
          <div className="bg-black/20 rounded-xl p-5">
            <div className="text-xs font-bold tracking-widest uppercase text-text-muted mb-2">Cel mai bun ptr începători</div>
            <div className="text-sm leading-relaxed"><strong>XTB</strong> — platformă mai intuitivă, cont demo excelent, educație premium.</div>
          </div>
          <div className="bg-black/20 rounded-xl p-5">
            <div className="text-xs font-bold tracking-widest uppercase text-text-muted mb-2">Cel mai bun ptr BVB-only</div>
            <div className="text-sm leading-relaxed"><strong>Trading 212</strong> — acces nativ la toată piața românească, date live BVB incluse.</div>
          </div>
        </div>
      </motion.div>

      {/* COMPARISON TABLE */}
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold mb-6">Comparație completă punct cu punct</h2>
      <div className="overflow-x-auto border border-border rounded-xl mb-16">
        <table className="w-full text-sm text-left whitespace-nowrap md:whitespace-normal">
          <thead>
            <tr className="bg-white/5 border-b border-border text-[11px] font-bold tracking-widest uppercase text-text-muted">
              <th className="p-4">Criteriu</th>
              <th className="p-4 bg-accent-dim/10 text-accent">XTB</th>
              <th className="p-4">Trading 212</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {[
              { c: "Comision acțiuni BVB", x: "0% (până la €100k/lună)", t: "0% fără plafon", xw: true, tw: false },
              { c: "Comision US/EU", x: "0% (până la €100k/lună)", t: "0.40% + €1.00/ordin", xw: true, tw: false },
              { c: "Acces piața AeRO", x: "Parțial (~30 companii)", t: "Complet — toate", xw: false, tw: true },
              { c: "Titluri Fidelis", x: "Nu", t: "Da — 0.10% comision", xw: false, tw: true },
              { c: "Obligațiuni BVB", x: "Limitat", t: "Complet", xw: false, tw: true },
              { c: "Date live BVB", x: "Delayed (15 min)", t: "Da — timp real inclus", xw: false, tw: true },
              { c: "Platformă web", x: "xStation — intuitivă", t: "Arena XT / Web", xw: true, tw: false },
              { c: "Cont demo gratuit", x: "Da — €100k virtuali", t: "Nu oferă", xw: true, tw: false },
              { c: "Dobândă la cash", x: "Da — până la 3.4% EUR", t: "Nu", xw: true, tw: false },
              { c: "Suport în română", x: "Da — chat și email", t: "Da — telefon, chat", xw: false, tw: true },
            ].map((row, i) => (
              <tr key={i} className="hover:bg-white/[0.02]">
                <td className="p-4 font-semibold text-text-secondary">{row.c}</td>
                <td className={`p-4 bg-accent-dim/5 ${row.xw ? "text-accent font-bold" : "text-text-muted"}`}>{row.x}</td>
                <td className={`p-4 ${row.tw ? "text-accent2 font-bold" : "text-text-muted"}`}>{row.t}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* COST CALCULATOR */}
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold mb-6">Calculator de costuri real — Cât plătești efectiv?</h2>
      <p className="text-text-secondary mb-8">Să luăm un exemplu concret: investești <strong>5.000 RON în acțiuni SNP (Petrom)</strong> la BVB. Cum diferă costurile?</p>
      
      <div className="bg-bg-card border border-border rounded-2xl p-6 md:p-8 mb-6">
        <div className="font-[family-name:var(--font-display)] text-lg font-bold mb-6">Exemplu: Cumpăr și vând 5.000 RON acțiuni SNP</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-black/20 border border-white/5 rounded-xl p-6">
            <div className="text-sm font-bold text-accent mb-4">XTB</div>
            <div className="flex justify-between text-sm py-2 border-b border-white/5"><span className="text-text-muted">Cumpărare</span><span className="font-bold text-accent">0 RON</span></div>
            <div className="flex justify-between text-sm py-2 border-b border-white/5"><span className="text-text-muted">Vânzare</span><span className="font-bold text-accent">0 RON</span></div>
            <div className="flex justify-between text-base py-3 font-bold"><span className="text-text">Total comisioane</span><span className="text-accent">0 RON</span></div>
          </div>
          <div className="bg-black/20 border border-white/5 rounded-xl p-6">
            <div className="text-sm font-bold text-text-secondary mb-4">Trading 212</div>
            <div className="flex justify-between text-sm py-2 border-b border-white/5"><span className="text-text-muted">Cumpărare</span><span>21.5 RON*</span></div>
            <div className="flex justify-between text-sm py-2 border-b border-white/5"><span className="text-text-muted">Vânzare</span><span>21.5 RON*</span></div>
            <div className="flex justify-between text-base py-3 font-bold"><span className="text-text">Total comisioane</span><span className="text-[var(--color-red)]">43 RON</span></div>
          </div>
        </div>
        <p className="text-[11px] text-text-muted mt-4 opacity-70">
          *Trading 212: 0.40% × 5.000 RON = 20 RON + €0.30 (~1.5 RON) = ~21.5 RON per tranzacție. La XTB, comisionul 0% se aplică pentru volume sub €100.000/lună.
        </p>
      </div>

      <p className="text-text-secondary mb-16 leading-relaxed">
        Pe un portofoliu de 50.000 RON tranzacționat de 10 ori pe an, diferența de cost poate ajunge la <strong>câteva sute de RON anual</strong>. La volume mari, XTB câștigă clar pe costuri.
      </p>

      {/* SCENARIOS */}
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold mb-6">Cine ar trebui să aleagă ce broker?</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
        {[
          { l: "Începător, primii pași", w: "XTB", desc: "Cont demo, conținut educativ, platformă intuitivă. Comision 0% îți permite să înveți fără costuri ridicate." },
          { l: "BVB-only, toate companiile", w: "Trading 212", desc: "Acces AeRO complet, Fidelis, obligațiuni BVB, date live incluse. Nu există alternativă mai bună pentru BVB pur." },
          { l: "Portofoliu diversificat global", w: "XTB", desc: "Comision 0% pe acțiuni US, EU, ETF-uri globale. Ideal dacă vrei și Apple și SNP cu comisioane minime." },
          { l: "Titluri de stat Fidelis", w: "Trading 212", desc: "XTB nu oferă Fidelis. Trading 212 este o opțiune excelentă cu acces direct la titlurile de stat românești." },
        ].map((s, i) => (
          <div key={i} className="bg-bg-card border border-border rounded-xl p-6">
            <div className="text-[10px] font-bold uppercase tracking-wider text-text-muted mb-3">{s.l}</div>
            <div className={`font-[family-name:var(--font-display)] text-xl font-bold mb-2 ${s.w === "XTB" ? "text-accent" : "text-accent2"}`}>→ {s.w}</div>
            <div className="text-sm text-text-secondary leading-relaxed">{s.desc}</div>
          </div>
        ))}
      </div>

      <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold mb-6">Concluzia noastră</h2>
      <div className="space-y-4 text-text-secondary leading-relaxed mb-16">
        <p>Nu există un răspuns universal la întrebarea „XTB sau Trading 212?&rdquo; — depinde complet de ce vrei să investești și cum.</p>
        <p><strong className="text-accent">XTB câștigă</strong> dacă: vrei comision 0%, investești internațional, ești la început și ai nevoie de cont demo, sau preferi o aplicație mobilă modernă.</p>
        <p><strong className="text-accent2">Trading 212 câștigă</strong> dacă: vrei accesul complet la BVB (inclusiv AeRO), vrei Fidelis, și nu te deranjează comisioanele un pic mai mari.</p>
        <div className="bg-white/5 border border-border rounded-xl p-5 mt-4">
          <strong className="text-text">Strategia optimă:</strong> Mulți investitori deschid conturi la amândoi. Folosește XTB pentru acțiunile internaționale și ETF-urile globale (0% comision), și Trading 212 pentru companiile AeRO și titluri de stat Fidelis. Costul de administrare este zero.
        </div>
      </div>

      {/* CTA PAIR */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        <div className="bg-accent-dim/10 border border-accent rounded-2xl p-8 text-center premium-card">
          <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold mb-2">XTB</h3>
          <div className="font-[family-name:var(--font-display)] text-4xl font-extrabold text-accent mb-4">9.4/10</div>
          <p className="text-sm text-text-secondary mb-8 h-10">Comision 0% acțiuni și ETF-uri până la €100k/lună. Fără depozit minim.</p>
          <a href={AFFILIATE_LINKS.xtb.href} target="_blank" rel="nofollow noopener sponsored" className="btn-glow block w-full py-3.5 bg-accent text-bg font-bold rounded-xl mb-3">
            Vezi platforma XTB →
          </a>
          <p className="text-[10px] text-text-muted opacity-70">Capital în pericol. 79% din conturile retail pierd bani la CFD-uri.</p>
        </div>

        <div className="bg-bg-card border border-border rounded-2xl p-8 text-center">
          <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold mb-2">Trading 212</h3>
          <div className="font-[family-name:var(--font-display)] text-4xl font-extrabold text-text mb-4">8.8/10</div>
          <p className="text-sm text-text-secondary mb-8 h-10">Acces complet BVB + AeRO. Titluri de stat Fidelis.</p>
          <Link href="/brokeri" className="block w-full py-3.5 bg-green-dim/10 text-accent2 border border-green-border font-bold rounded-xl mb-3 hover:bg-green-dim/20 transition-colors">
            Compară brokeri →
          </Link>
          <p className="text-[10px] text-text-muted opacity-70">Investițiile implică riscuri. Nu constituie consultanță financiară.</p>
        </div>
      </div>
      
      <div className="text-[10px] text-text-muted/50 leading-[1.6] text-center max-w-[800px] mx-auto mt-8 mb-4">
        Unele butoane către brokeri sunt linkuri afiliate. GhidBursa.ro poate primi un comision dacă deschizi cont prin aceste linkuri, fără cost suplimentar pentru tine. Conținutul este informativ, nu recomandare de investiții.
      </div>
    </div>
  );
}

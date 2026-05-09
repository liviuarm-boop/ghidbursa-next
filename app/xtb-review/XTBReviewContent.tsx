"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BrokerLogo } from "@/components/ui/BrokerLogo";
import { AFFILIATE_LINKS } from "@/lib/constants";
import { LanguageNotice } from "@/components/ui/LanguageNotice";

const SCORE_BARS = [
  { label: "Comisioane", score: 9.8, width: 98 },
  { label: "Platformă", score: 9.5, width: 95 },
  { label: "Siguranță", score: 9.6, width: 96 },
  { label: "Suport clienți", score: 8.8, width: 88 },
  { label: "Ofertă instrumente", score: 9.2, width: 92 },
  { label: "Ușurință utilizare", score: 9.0, width: 90 },
];

const PROS = [
  "Comision 0% la acțiuni și ETF-uri până la €100.000/lună",
  "Platformă xStation modernă, rapidă și intuitivă",
  "Acces la peste 5.800 instrumente — BVB, US, Europa, crypto",
  "Reglementat de CySEC (UE) și ASF (România)",
  "Cont demo gratuit nelimitat",
  "Suport în limba română",
  "Fără depozit minim",
  "Dobândă la cash neutilizat (până la 3.4% EUR)",
];

const CONS = [
  "Comision 0.5% peste €100.000/lună tranzacționat",
  "Spread mai mare față de brokeri specializați BVB",
  "Nu oferă acțiuni fracționate pentru toate piețele",
  "Retragere gratuită o dată pe lună (altfel €5)",
  "Nu oferă titluri de stat Fidelis direct",
];

const COMM_TABLE = [
  { type: "Acțiuni reale (până la €100k/lună)", fee: "0%", note: "Include BVB, NYSE, NASDAQ, London, etc.", highlight: true },
  { type: "ETF-uri reale (până la €100k/lună)", fee: "0%", note: "Peste 300 ETF-uri disponibile", highlight: true },
  { type: "Acțiuni/ETF peste €100k/lună", fee: "0.5% (min €10)", note: "Aplicabil doar pentru volumul depășit", highlight: false },
  { type: "CFD acțiuni US", fee: "$0.08/acțiune", note: "Min $8 per tranzacție", highlight: false },
  { type: "CFD Forex", fee: "Spread variabil", note: "De la 0.1 pip pentru majore", highlight: false },
  { type: "Depozit", fee: "0%", note: "Prin card sau transfer bancar", highlight: false },
  { type: "Retragere (1/lună)", fee: "0%", note: "Prima retragere lunară gratuită", highlight: false },
  { type: "Retragere suplimentară", fee: "€5", note: "Din a doua retragere lunară", highlight: false },
  { type: "Inactivitate (12 luni)", fee: "€10/lună", note: "Dacă nu tranzacționezi 12 luni consecutive", highlight: false },
];

const FACTS = [
  { key: "Fondat", val: "2002, Polonia" },
  { key: "Reglementat", val: "CySEC + ASF ✓", good: true },
  { key: "Depozit minim", val: "Fără minim ✓", good: true },
  { key: "Comision acțiuni", val: "0% (până la €100k)", good: true },
  { key: "Acces BVB", val: "Da ✓", good: true },
  { key: "Platformă mobilă", val: "iOS + Android ✓", good: true },
  { key: "Cont demo", val: "Gratuit, nelimitat", good: true },
  { key: "Suport română", val: "Da ✓", good: true },
  { key: "Protecție fonduri", val: "€20.000 UE", good: true },
];

const TOC = [
  { id: "cine", label: "Cine este XTB?" },
  { id: "comisioane", label: "Comisioane complete" },
  { id: "platforma", label: "Platforma xStation" },
  { id: "bvb", label: "XTB și BVB" },
  { id: "siguranta", label: "Siguranță și reglementare" },
  { id: "pentru-cine", label: "Pentru cine este potrivit?" },
  { id: "cum-deschizi", label: "Cum deschizi cont" },
];

const xtbAff = AFFILIATE_LINKS.xtb;

export function XTBReviewContent() {
  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 items-start pt-4">
        {/* ── Main Content ── */}
        <main>
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-text-muted mb-6">
            <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
            <span>›</span>
            <Link href="/brokeri" className="hover:text-accent transition-colors">Brokeri</Link>
            <span>›</span>
            <span className="text-text-secondary">Review XTB Romania</span>
          </div>
          <LanguageNotice />
          <span className="inline-block text-[11px] font-bold tracking-[0.12em] uppercase text-accent bg-accent-dim border border-accent-border px-3 py-1.5 rounded mb-5">
            Review broker
          </span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,48px)] font-extrabold leading-[1.08] tracking-[-0.01em] text-text mb-5"
          >
            XTB România 2026: 0% comision, reglementat, recomandat.
          </motion.h1>

          <div className="flex items-center gap-5 text-[13px] text-text-muted py-5 border-y border-border mb-10">
            <span>Actualizat: 2026</span>
            <span>12 min lectură</span>
            <span>Verificat de echipa GhidBursa</span>
          </div>

          {/* Score Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-bg-card border border-border rounded-2xl p-8 mb-10 flex flex-col md:flex-row gap-8 items-center"
          >
            <div className="text-center shrink-0">
              <BrokerLogo src="https://s3-symbol-logo.tradingview.com/xtb--600.png" alt="XTB" size={48} className="mx-auto mb-3" />
              <div className="font-[family-name:var(--font-display)] text-[72px] font-bold leading-none bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, var(--color-accent), var(--color-green))" }}>
                9.4
              </div>
              <div className="text-xs text-text-muted mt-2">Scor GhidBursa</div>
              <div className="text-[11px] text-text-muted">din 10 posibile</div>
            </div>
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {SCORE_BARS.map((bar) => (
                <div key={bar.label} className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-[13px] text-text-muted">
                    <span>{bar.label}</span>
                    <span className="text-text font-semibold">{bar.score}</span>
                  </div>
                  <div className="h-1.5 bg-border rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-accent to-green" style={{ width: `${bar.width}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Verdict */}
          <div className="bg-green-dim/30 border border-green-border rounded-xl p-6 mb-10">
            <h3 className="font-[family-name:var(--font-display)] font-bold text-base text-green mb-3 flex items-center gap-2">
              ✓ Verdictul GhidBursa
            </h3>
            <p className="text-[15px] text-text leading-[1.7]">
              XTB este, în opinia noastră, <strong>cel mai bun broker pentru investitorii români</strong> în 2026 — în special pentru cei care vor să investească atât la BVB cât și pe piețele internaționale. Comisioanele zero pentru acțiuni până la €100.000/lună, platforma xStation excelentă și reglementarea solidă îl fac alegerea corectă pentru 90% dintre investitorii retail.
            </p>
          </div>

          {/* Pros/Cons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border rounded-xl overflow-hidden mb-10">
            <div className="bg-bg-card p-6">
              <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-green mb-4">✓ Avantaje XTB</h4>
              <ul className="space-y-2.5">
                {PROS.map((p) => (
                  <li key={p} className="flex gap-2.5 text-sm text-text-secondary">
                    <span className="text-green font-bold shrink-0">✓</span>{p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-bg-card p-6">
              <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-[var(--color-red)] mb-4">✗ Dezavantaje XTB</h4>
              <ul className="space-y-2.5">
                {CONS.map((c) => (
                  <li key={c} className="flex gap-2.5 text-sm text-text-secondary">
                    <span className="text-[var(--color-red)] font-bold shrink-0">✗</span>{c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Article Content */}
          <div className="space-y-0">
            <h2 id="cine" className="font-[family-name:var(--font-display)] text-[28px] font-bold tracking-[-0.01em] text-text pt-10 border-t border-border mt-10 mb-5">
              Cine este XTB și de ce este popular în România?
            </h2>
            <p className="text-base text-text-secondary/85 leading-[1.8] mb-4">XTB (X-Trade Brokers) este un broker polonez fondat în 2002, listat la bursa din Varșovia și reglementat în toată Europa. Este unul dintre cei mai mari brokeri CFD și de acțiuni din Europa, cu peste <strong className="text-text">1 milion de clienți activi</strong> și prezență în 13 țări.</p>
            <p className="text-base text-text-secondary/85 leading-[1.8] mb-4">În România, XTB a crescut exploziv în ultimii 3 ani, devenind cel mai descărcat broker din App Store și Google Play. Motivul principal: <strong className="text-text">comisionul zero</strong> la acțiuni și ETF-uri a schimbat complet calculul pentru investitorii retail.</p>
            <div className="bg-accent-dim/30 border border-accent-border/30 rounded-xl p-5 my-6">
              <p className="text-sm text-text-secondary/80 leading-[1.7]"><strong className="text-text">Important:</strong> XTB este listat la bursa din Varșovia (ticker: XTB), ceea ce înseamnă că este o companie publică supusă raportărilor periodice. Asta adaugă un nivel suplimentar de transparență.</p>
            </div>

            <h2 id="comisioane" className="font-[family-name:var(--font-display)] text-[28px] font-bold tracking-[-0.01em] text-text pt-10 border-t border-border mt-10 mb-5">
              Comisioane XTB — Cât costă să investești?
            </h2>
            <p className="text-base text-text-secondary/85 leading-[1.8] mb-6">Structura de comisioane a XTB este unul din principalele motive pentru care este atât de popular:</p>
            <div className="overflow-x-auto rounded-xl border border-border mb-6">
              <table className="w-full border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-white/[0.02]">
                    <th className="p-3.5 text-left text-[11px] font-bold tracking-[0.1em] uppercase text-text-muted border-b border-border">Tip instrument</th>
                    <th className="p-3.5 text-left text-[11px] font-bold tracking-[0.1em] uppercase text-text-muted border-b border-border">Comision</th>
                    <th className="p-3.5 text-left text-[11px] font-bold tracking-[0.1em] uppercase text-text-muted border-b border-border">Observații</th>
                  </tr>
                </thead>
                <tbody>
                  {COMM_TABLE.map((row) => (
                    <tr key={row.type} className={`hover:bg-white/[0.02] ${row.highlight ? "text-green font-semibold" : ""}`}>
                      <td className="p-4 text-sm border-b border-border">{row.highlight ? <strong>{row.type}</strong> : row.type}</td>
                      <td className="p-4 text-sm border-b border-border">{row.highlight ? <strong>{row.fee}</strong> : row.fee}</td>
                      <td className="p-4 text-sm border-b border-border text-text-secondary">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-gold/5 border border-gold/15 rounded-xl p-5 my-6">
              <h4 className="font-bold text-gold text-sm mb-2">Atenție la taxa de inactivitate</h4>
              <p className="text-sm text-text-secondary/75 leading-[1.6]">Dacă nu faci nicio tranzacție timp de 12 luni, XTB percepe €10/lună taxă de inactivitate. Soluția simplă: fă cel puțin o tranzacție pe an.</p>
            </div>

            <h2 id="platforma" className="font-[family-name:var(--font-display)] text-[28px] font-bold tracking-[-0.01em] text-text pt-10 border-t border-border mt-10 mb-5">
              Platforma xStation — Cum funcționează?
            </h2>
            <p className="text-base text-text-secondary/85 leading-[1.8] mb-4">xStation este platforma proprie a XTB și este, obiectiv vorbind, una din cele mai bune platforme de tranzacționare pentru retail. Este disponibilă pe <strong className="text-text">web, desktop (Windows/Mac) și mobil (iOS/Android)</strong>.</p>
            <p className="text-base text-text-secondary/85 leading-[1.8] mb-4"><strong className="text-text">Screener de acțiuni</strong> — filtrare după sectoare, performanță, P/E și alți indicatori.</p>
            <p className="text-base text-text-secondary/85 leading-[1.8] mb-4"><strong className="text-text">Grafice avansate</strong> — peste 30 de indicatori tehnici, similar cu TradingView.</p>
            <p className="text-base text-text-secondary/85 leading-[1.8] mb-4"><strong className="text-text">Conținut educativ</strong> — cursuri video, articole și webinare direct în platformă.</p>

            <h2 id="bvb" className="font-[family-name:var(--font-display)] text-[28px] font-bold tracking-[-0.01em] text-text pt-10 border-t border-border mt-10 mb-5">
              XTB și BVB — Ce acțiuni românești poți cumpăra?
            </h2>
            <p className="text-base text-text-secondary/85 leading-[1.8] mb-4">XTB oferă acțiuni listate la BVB, inclusiv cele mai lichide companii din indicele BET: Petrom (SNP), Banca Transilvania (TLV), BRD, Hidroelectrica (H2O), Transgaz (TGN), Transelectrica (TEL), Fondul Proprietatea (FP), Digi (DIGI), MedLife și altele.</p>

            <h2 id="siguranta" className="font-[family-name:var(--font-display)] text-[28px] font-bold tracking-[-0.01em] text-text pt-10 border-t border-border mt-10 mb-5">
              Siguranță și reglementare
            </h2>
            <p className="text-base text-text-secondary/85 leading-[1.8] mb-4">XTB este unul dintre cei mai bine reglementați brokeri: autorizat de <strong className="text-text">KNF</strong> (Polonia), <strong className="text-text">CySEC</strong> (Cipru/UE), <strong className="text-text">ASF</strong> (România). Listat public pe WSE. Fonduri segregate, protecție până la <strong className="text-text">€20.000 EUR</strong>.</p>

            <h2 id="pentru-cine" className="font-[family-name:var(--font-display)] text-[28px] font-bold tracking-[-0.01em] text-text pt-10 border-t border-border mt-10 mb-5">
              XTB este potrivit pentru tine?
            </h2>
            <p className="text-base text-text-secondary/85 leading-[1.8] mb-4"><strong className="text-text">Alege XTB dacă:</strong> vrei acțiuni internaționale + BVB, tranzacționezi sub €100k/lună, vrei platformă modernă, ești începător, sau vrei ETF-uri globale.</p>
            <p className="text-base text-text-secondary/85 leading-[1.8] mb-4"><strong className="text-text">Alege alt broker dacă:</strong> vrei acces la piața AeRO, tranzacționezi volume foarte mari exclusiv pe BVB, sau vrei Fidelis direct.</p>

            <h2 id="cum-deschizi" className="font-[family-name:var(--font-display)] text-[28px] font-bold tracking-[-0.01em] text-text pt-10 border-t border-border mt-10 mb-5">
              Cum deschizi cont la XTB — Pas cu pas
            </h2>
            <p className="text-base text-text-secondary/85 leading-[1.8] mb-4"><strong className="text-text">Pasul 1:</strong> Accesează XTB.com → &quot;Deschide cont&quot; (10-15 min).</p>
            <p className="text-base text-text-secondary/85 leading-[1.8] mb-4"><strong className="text-text">Pasul 2:</strong> Completează datele personale.</p>
            <p className="text-base text-text-secondary/85 leading-[1.8] mb-4"><strong className="text-text">Pasul 3:</strong> Verificare identitate (CI sau pașaport).</p>
            <p className="text-base text-text-secondary/85 leading-[1.8] mb-4"><strong className="text-text">Pasul 4:</strong> Chestionar experiență investiții (cerință UE).</p>
            <p className="text-base text-text-secondary/85 leading-[1.8] mb-4"><strong className="text-text">Pasul 5:</strong> Depune fonduri — fără minim.</p>
            <p className="text-base text-text-secondary/85 leading-[1.8] mb-4"><strong className="text-text">Pasul 6:</strong> Cont activat în 1-3 zile lucrătoare.</p>
          </div>

          {/* Bottom CTA */}
          <div className="bg-gradient-to-r from-accent-dim/30 to-green-dim/20 border border-accent-border/40 rounded-2xl p-8 text-center mt-10">
            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-text mb-2">Platforma XTB</h3>
            <p className="text-sm text-text-muted mb-5 max-w-[400px] mx-auto">Review verificat de echipa GhidBursa. Comisioane, siguranță și platformă analizate independent.</p>
            <a href={xtbAff.href} target="_blank" rel="nofollow noopener sponsored" className="inline-flex items-center px-8 py-3.5 text-base font-bold bg-accent text-bg rounded-xl hover:bg-accent/90 transition-colors">
              Vezi platforma XTB →
            </a>
            <br />
            <Link href="/brokeri" className="inline-block mt-3 text-sm text-text-muted hover:text-accent transition-colors">← Compară toți brokerii</Link>
            <p className="text-[11px] text-text-muted mt-3 opacity-70">Link afiliere. Nu constituie consultanță financiară. Investițiile implică riscuri.</p>
          </div>

          {/* Compliance */}
          <div className="mt-8 space-y-3 text-xs text-text-muted leading-[1.6]">
            <div className="bg-bg-card border border-border rounded-lg p-4">
              <strong>Avertisment risc XTB:</strong> CFD-urile sunt instrumente complexe și au un risc ridicat de a pierde rapid bani din cauza efectului de levier. 75% din conturile investitorilor de retail pierd bani atunci când tranzacționează CFD-uri cu acest furnizor.
            </div>
          </div>
        </main>

        {/* ── Sidebar ── */}
        <aside className="hidden lg:flex flex-col gap-6 sticky top-[100px]">
          {/* CTA Card */}
          <div className="bg-bg-card border border-border rounded-2xl p-8 text-center">
            <div className="font-[family-name:var(--font-display)] text-[52px] font-bold leading-none bg-clip-text text-transparent mb-1" style={{ backgroundImage: "linear-gradient(135deg, var(--color-accent), var(--color-green))" }}>9.4</div>
            <div className="text-xs text-text-muted mb-6">Scor GhidBursa 2026</div>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-text mb-2">Vezi platforma XTB</h3>
            <p className="text-[13px] text-text-muted mb-6 leading-[1.6]">Comision 0% la acțiuni până la €100.000/lună. Fără depozit minim.</p>
            <a href={xtbAff.href} target="_blank" rel="nofollow noopener sponsored" className="block w-full py-3.5 text-center font-bold bg-accent text-bg rounded-lg hover:bg-accent/90 transition-colors mb-3">
              → Vezi platforma XTB
            </a>
            <Link href="/brokeri" className="block w-full py-3 text-center text-sm text-text-muted border border-border rounded-lg hover:border-text hover:text-text transition-colors">
              Compară toți brokerii
            </Link>
            <p className="text-[10px] text-text-muted mt-3 opacity-70">Investițiile implică riscuri. Capital în pericol.</p>
          </div>

          {/* TOC */}
          <div className="bg-bg-card border border-border rounded-2xl p-6">
            <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-text mb-4">Cuprins</h4>
            <ul className="space-y-2">
              {TOC.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="flex items-center gap-2 text-[13px] text-text-muted hover:text-accent transition-colors">
                    <span className="w-1 h-1 bg-border rounded-full shrink-0" />
                    {t.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Facts */}
          <div className="bg-bg-card border border-border rounded-2xl p-6">
            <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-text mb-4">Fapte rapide XTB</h4>
            {FACTS.map((f) => (
              <div key={f.key} className="flex justify-between items-center py-3 border-b border-border last:border-b-0 last:pb-0 text-[13px]">
                <span className="text-text-muted">{f.key}</span>
                <span className={`font-semibold text-right ${f.good ? "text-green" : "text-text"}`}>{f.val}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

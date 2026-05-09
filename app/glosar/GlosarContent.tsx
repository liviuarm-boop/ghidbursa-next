"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Search } from "lucide-react";
import { LanguageNotice } from "@/components/ui/LanguageNotice";

const TERMS = [
  { term: "Acțiune", def: "Titlu de valoare care reprezintă o parte din capitalul social al unei companii. Cumpărând o acțiune, devii coproprietar al companiei." },
  { term: "BET", def: "Indicele principal al Bursei de Valori București. Include cele mai lichide 20 de companii listate." },
  { term: "BVB", def: "Bursa de Valori București — piața principală de capital din România." },
  { term: "Broker", def: "Intermediar financiar autorizat care execută ordinele de cumpărare și vânzare ale investitorilor pe bursă." },
  { term: "CAGR", def: "Compound Annual Growth Rate — rata anuală compusă de creștere. Arată randamentul mediu anual al unei investiții." },
  { term: "Capitalizare bursieră", def: "Valoarea totală a acțiunilor unei companii = preț acțiune × număr acțiuni." },
  { term: "CFD", def: "Contract for Difference — instrument derivat care permite specularea pe prețul unui activ fără a-l deține. Riscant, cu efect de levier." },
  { term: "CySEC", def: "Cyprus Securities and Exchange Commission — autoritate de reglementare a serviciilor financiare din Cipru, recunoscută în toată UE." },
  { term: "DCA", def: "Dollar Cost Averaging — strategie de investiție regulată: investești o sumă fixă periodic, indiferent de preț." },
  { term: "Dividend", def: "Distribuire din profitul companiei către acționari. Se plătește per acțiune, de obicei anual." },
  { term: "Dividend Yield", def: "Randamentul dividendului = Dividend pe acțiune / Preț acțiune × 100. Arată cât câștigi din dividende relativ la preț." },
  { term: "EPS", def: "Earnings Per Share — profitul net per acțiune." },
  { term: "ETF", def: "Exchange Traded Fund — fond de investiții tranzacționat la bursă. Oferă diversificare instant." },
  { term: "Ex-dividend", def: "Data de la care acțiunea se tranzacționează fără drept la dividendul anunțat." },
  { term: "FCA", def: "Financial Conduct Authority — autoritate de reglementare financiară din Marea Britanie." },
  { term: "Fidelis", def: "Program de titluri de stat emise de Ministerul Finanțelor pentru populație. Dobândă fixă, impozit 0%." },
  { term: "Levier (Leverage)", def: "Multiplicator care permite tranzacționarea unei sume mai mari decât depozitul. Ex: levier 5:1 = controlezi €5000 cu €1000. RISCANT." },
  { term: "Lichiditate", def: "Capacitatea de a cumpăra/vinde rapid un activ fără a-i afecta semnificativ prețul." },
  { term: "Ordin limită", def: "Ordin de cumpărare/vânzare la un preț specificat. Se execută doar dacă piața atinge prețul." },
  { term: "Ordin market", def: "Ordin de cumpărare/vânzare la cel mai bun preț disponibil. Se execută instant." },
  { term: "P/B", def: "Price-to-Book — raportul preț/valoare contabilă. Sub 1 poate indica subevaluare." },
  { term: "P/E", def: "Price-to-Earnings — raportul preț/câștig. Arată câți lei plătești pentru fiecare leu de profit anual al companiei." },
  { term: "Portofoliu", def: "Totalitatea investițiilor deținute: acțiuni, ETF-uri, obligațiuni, cash etc." },
  { term: "ROE", def: "Return on Equity — rentabilitatea capitalurilor proprii. Măsoară eficiența cu care compania generează profit din capitalul acționarilor." },
  { term: "Spread", def: "Diferența dintre prețul de cumpărare (ask) și vânzare (bid). Cost implicit al tranzacționării." },
  { term: "Stop Loss", def: "Ordin automat de vânzare dacă prețul scade sub un nivel stabilit. Protejează de pierderi mari." },
  { term: "Volatilitate", def: "Măsura variației prețului unui activ. Volatilitate mare = fluctuații mari = risc mai mare." },
];

export function GlosarContent() {
  const [search, setSearch] = useState("");
  const filtered = TERMS.filter(t =>
    t.term.toLowerCase().includes(search.toLowerCase()) ||
    t.def.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20">
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
        <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
        <span>›</span>
        <span className="text-text-secondary">Glosar</span>
      </div>
      <LanguageNotice />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,42px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-text mb-3">
          Glosar <span className="gradient-text">investiții</span>
        </h1>
        <p className="text-base text-text-secondary max-w-[500px] leading-[1.7]">
          {TERMS.length} termeni de investiții explicați simplu, în limba română.
        </p>
      </motion.div>

      <div className="relative max-w-md mb-8">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
        <input type="text" placeholder="Caută termen..." value={search} onChange={e => setSearch(e.target.value)}
          className="w-full pl-11 pr-4 py-3 bg-bg-card border border-border rounded-xl text-sm text-text placeholder:text-text-muted focus:border-accent focus:outline-none transition-colors" />
      </div>

      <div className="space-y-0 border border-border rounded-xl overflow-hidden">
        {filtered.map((t, i) => (
          <motion.div key={t.term} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }}
            className="flex flex-col sm:flex-row gap-2 sm:gap-6 p-5 border-b border-border last:border-b-0 hover:bg-white/[0.02] transition-colors">
            <dt className="font-[family-name:var(--font-display)] font-bold text-accent shrink-0 sm:w-48">{t.term}</dt>
            <dd className="text-sm text-text-secondary leading-[1.7]">{t.def}</dd>
          </motion.div>
        ))}
        {filtered.length === 0 && <div className="p-8 text-center text-text-muted">Niciun termen găsit.</div>}
      </div>
    </div>
  );
}

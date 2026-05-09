import { GuidePageContent } from "@/components/guides/GuidePageContent";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Fidelis 2026 — Ghid Complet Titluri de Stat | GhidBursa.ro", description: "Tot ce trebuie să știi despre Fidelis 2026: dobânzi, cum cumperi, impozit 0%, comparație cu depozite bancare." };

const DATA = {
  title: "Fidelis 2026 — Ghid complet titluri de stat",
  category: "Titluri de stat",
  categoryColor: "gold" as const,
  readTime: "8 min lectură",
  keyPoints: [
    "Dobândă fixă garantată de statul român",
    "Impozit 0% pe dobândă (vs 10% la depozite)",
    "Se cumpără prin orice broker cu acces BVB",
    "Maturitate 1, 3 sau 5 ani — alegi tu",
    "Risc minim — garantat de Ministerul Finanțelor",
  ],
  sections: [
    { id: "ce-sunt", title: "Ce sunt titlurile Fidelis?", content: "Fidelis sunt obligațiuni emise de Ministerul Finanțelor Publice, destinate populației. Practic, împrumuți bani statului și primești dobândă fixă, garantată. Sunt listate la BVB și se pot cumpăra/vinde oricând." },
    { id: "dobanzi", title: "Dobânzi Fidelis 2026", content: "Emisiunea Fidelis 2026 oferă:\n• 1 an RON: ~6.85% dobândă fixă\n• 3 ani RON: ~7.10% dobândă fixă\n• 5 ani RON: ~7.25% dobândă fixă\n• 1 an EUR: ~4.25% dobândă fixă\n• 5 ani EUR: ~5.00% dobândă fixă\n\nAceste dobânzi sunt NETE — impozit 0% pe Fidelis." },
    { id: "cum-cumperi", title: "Cum cumperi Fidelis?", content: "1. În perioada de emisiune: direct prin BVB, prin orice broker (XTB, IBKR, BRD, BT Capital)\n2. Pe piața secundară: după emisiune, se tranzacționează la BVB ca orice acțiune\n3. Minim 100 RON (1 unitate) — accesibil oricui" },
    { id: "vs-depozite", title: "Fidelis vs Depozite bancare", content: "Exemplu: 10.000 RON pe 1 an\n• Fidelis: 6.85% × 10.000 = 685 RON dobândă NETĂ\n• Depozit bancar 5%: 500 RON brut → 450 RON net (10% impozit)\n\nFidelis oferă ~50% mai mult randament net decât depozitele bancare echivalente." },
    { id: "riscuri", title: "Riscuri Fidelis", content: "Risc de credit: extrem de mic — ar trebui ca statul român să dea faliment. Risc de piață: dacă vinzi înainte de maturitate, prețul poate fi sub valoarea nominală. Risc inflație: dacă inflația depășește dobânda, pierzi putere de cumpărare." },
  ],
  disclaimer: "Informații orientative. Verifică termenii exacti ai emisiunii pe site-ul Ministerului Finanțelor.",
};

export default function FidelisGuidePage() {
  return <GuidePageContent data={DATA} />;
}

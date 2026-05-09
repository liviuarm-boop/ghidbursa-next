import { GuidePageContent } from "@/components/guides/GuidePageContent";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Cum Citești P/E, P/B, ROE — Analiză Fundamentală BVB | GhidBursa.ro", description: "Ghid complet analiză fundamentală: P/E, P/B, ROE, EPS cu exemple reale de pe BVB." };

const DATA = {
  title: "Cum citești P/E, P/B, ROE — Analiză fundamentală",
  category: "Analiză",
  categoryColor: "accent" as const,
  readTime: "12 min lectură",
  keyPoints: [
    "P/E = Preț / Profit pe acțiune — cât plătești pentru fiecare leu de profit",
    "P/B = Preț / Valoare contabilă — dacă acțiunea e sub-/supra-evaluată",
    "ROE = Profit net / Capitaluri proprii — eficiența managementului",
    "Compară întotdeauna cu media sectorului, nu absolut",
  ],
  sections: [
    { id: "pe", title: "P/E Ratio — Ce înseamnă?", content: "Price-to-Earnings = Prețul acțiunii împărțit la profitul pe acțiune (EPS). Un P/E de 8 înseamnă că plătești 8 lei pentru fiecare leu de profit anual.\n\nExemple BVB 2026:\n• TLV (Banca Transilvania): P/E ~8.2x — rezonabil pentru banking\n• SNP (OMV Petrom): P/E ~4.8x — ieftin, dar sector ciclic\n• H2O (Hidroelectrica): P/E ~11.2x — mai scump, dar creștere stabilă" },
    { id: "pb", title: "P/B Ratio — Valoare contabilă", content: "Price-to-Book = Prețul acțiunii / Valoarea contabilă pe acțiune. Un P/B sub 1 sugerează că acțiunea se tranzacționează sub valoarea activelor nete.\n\nP/B este foarte util pentru bănci:\n• TLV: P/B ~1.4x — piața plătește o primă pentru calitatea managementului\n• BRD: P/B ~1.1x — mai aproape de valoarea contabilă" },
    { id: "roe", title: "ROE — Return on Equity", content: "Return on Equity = Profit net / Capitaluri proprii × 100. Măsoară cât de eficient folosește compania capitalul acționarilor.\n\nROE bun > 15%. Excelent > 20%.\n• TLV: ROE ~18% — eficient\n• H2O: ROE ~22% — excelent" },
    { id: "greșeli", title: "Greșeli frecvente", content: "• Nu compara P/E-ul unei bănci cu cel al unei companii tech\n• Un P/E mic nu înseamnă automat 'ieftin' — poate fi o companie în declin\n• ROE mare cu datorii mari = risc ascuns\n• Verifică datele pe minimum 3 ani, nu doar pe ultimul" },
  ],
};

export default function AnalizaFundamentalaPage() {
  return <GuidePageContent data={DATA} />;
}

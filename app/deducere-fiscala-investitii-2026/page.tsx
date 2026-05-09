import { GuidePageContent } from "@/components/guides/GuidePageContent";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Deducere Fiscală 2.000 RON Investiții BVB 2026 | GhidBursa.ro", description: "OUG 8/2026: cum funcționează deducerea fiscală de 2.000 RON pentru investiții la BVB." };

const DATA = {
  title: "2.000 RON deducere fiscală la investiții BVB",
  category: "Deducere fiscală 2026",
  categoryColor: "green" as const,
  readTime: "6 min lectură",
  keyPoints: [
    "OUG 8/2026 — nouă facilitate fiscală",
    "Deduci până la 2.000 RON/an din venitul impozabil",
    "Valabilă pentru acțiuni cumpărate pe BVB",
    "Trebuie ținute minim 12 luni",
    "Economisești efectiv 200 RON impozit (10%)",
  ],
  sections: [
    { id: "ce-este", title: "Ce prevede OUG 8/2026?", content: "Începând cu 2026, persoanele fizice pot deduce din venitul impozabil sumele investite la BVB, până la un plafon de 2.000 RON/an. Practic, statul îți oferă un stimulent fiscal pentru a investi pe piața românească." },
    { id: "conditii", title: "Condiții de eligibilitate", content: "1. Investiția trebuie făcută în acțiuni listate la BVB\n2. Acțiunile trebuie păstrate minim 12 luni\n3. Deducerea maximă: 2.000 RON/an\n4. Se aplică la impozitul pe venit (10%)\n5. Nu se aplică la ETF-uri sau obligațiuni" },
    { id: "calcul", title: "Cât economisești?", content: "Exemplu: investești 2.000 RON în acțiuni TLV\n• Deducere din venitul impozabil: 2.000 RON\n• Economie impozit: 2.000 × 10% = 200 RON\n• Practic, statul îți dă 200 RON pentru că ai investit pe BVB\n\nPlus câștigul de capital și dividendele acțiunilor." },
    { id: "cum-aplici", title: "Cum aplici deducerea?", content: "1. Cumperi acțiuni BVB prin broker (XTB, IBKR etc.)\n2. Le păstrezi minim 12 luni\n3. La Declarația Unică D212, secțiunea Deduceri\n4. Atașezi extras de cont de la broker ca dovadă\n5. ANAF reduce impozitul cu suma deductibilă" },
  ],
  disclaimer: "Verifică legislația actuală pe site-ul ANAF. Informațiile se pot modifica.",
};

export default function DeducereFiscalaPage() {
  return <GuidePageContent data={DATA} />;
}

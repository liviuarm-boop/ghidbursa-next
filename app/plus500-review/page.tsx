import type { Metadata } from "next";
import { BrokerReviewContent } from "@/components/reviews/BrokerReviewContent";

export const metadata: Metadata = {
  title: "Review Plus500 România 2026 — CFD, Comisioane | GhidBursa.ro",
  description: "Review complet Plus500 2026. Platformă CFD, spread-uri, reglementare FCA/CySEC.",
};

const DATA = {
  name: "Plus500",
  slug: "plus500",
  score: 8.9,
  logoUrl: "https://s3-symbol-logo.tradingview.com/plus500--600.png",
  verdict: "Plus500 este o platformă CFD solidă cu interfață intuitivă și reglementare multiplă. Nu oferă acțiuni reale — doar CFD-uri. Riscul de pierdere este ridicat (80%).",
  scores: [
    { label: "Comisioane", score: 8.5 },
    { label: "Platformă", score: 9.2 },
    { label: "Siguranță", score: 9.0 },
    { label: "Suport clienți", score: 7.5 },
    { label: "Ofertă instrumente", score: 8.0 },
    { label: "Ușurință utilizare", score: 9.5 },
  ],
  pros: [
    "Interfață extrem de simplă și intuitivă",
    "Fără comision — spread inclus în preț",
    "Reglementat FCA + CySEC + ASIC",
    "Listat la London Stock Exchange",
    "Cont demo gratuit și nelimitat",
    "Protecție sold negativ garantată",
    "Peste 2.700 instrumente CFD",
  ],
  cons: [
    "NU oferă acțiuni reale — doar CFD-uri",
    "80% din conturile retail pierd bani",
    "Spread-uri pot fi mari în volatilitate",
    "Nu oferă acces real la BVB",
    "Taxă inactivitate €10/lună (3 luni)",
  ],
  commissions: [
    { type: "CFD Acțiuni", fee: "Spread inclus", note: "Fără comision direct", highlight: true },
    { type: "CFD Indici", fee: "Spread inclus", note: "S&P 500, DAX etc.", highlight: false },
    { type: "CFD Forex", fee: "De la 0.6 pip", note: "Perechi majore", highlight: false },
    { type: "Depozit", fee: "0%", note: "Card, transfer, PayPal", highlight: false },
    { type: "Retragere", fee: "0%", note: "Procesare 1-3 zile", highlight: false },
    { type: "Inactivitate", fee: "€10/lună", note: "După 3 luni", highlight: false },
  ],
  facts: [
    { key: "Fondat", val: "2008, Israel" },
    { key: "Reglementat", val: "FCA+CySEC+ASIC ✓", good: true },
    { key: "Depozit minim", val: "$100" },
    { key: "Acțiuni reale", val: "Nu — doar CFD ✗", good: false },
    { key: "Cont demo", val: "Gratuit ✓", good: true },
    { key: "Protecție sold", val: "Negativă ✓", good: true },
    { key: "Listat public", val: "LSE ✓", good: true },
  ],
  sections: [
    { id: "cine", title: "Ce este Plus500?", content: "Plus500 este o platformă de tranzacționare CFD fondată în 2008, listată la LSE. Nu oferă acțiuni reale — toate instrumentele sunt CFD-uri. Populară pentru interfața simplă și reglementarea solidă." },
    { id: "riscuri", title: "Riscuri CFD — Important", content: "CFD-urile au efect de levier — poți pierde mai mult decât ai investit. 80% din conturile retail pierd bani. Plus500 oferă protecție sold negativ, dar riscul rămâne ridicat. CFD-urile NU sunt potrivite pentru investiții pe termen lung." },
    { id: "siguranta", title: "Siguranță și reglementare", content: "FCA (UK), CySEC (Cipru/UE), ASIC (Australia). Listat la LSE, capitalizare peste £1 miliard. Fonduri segregate." },
    { id: "pentru-cine", title: "Pentru cine este potrivit?", content: "DOAR pentru traderi experimentați care înțeleg riscurile CFD-urilor. NU pentru investitori pe termen lung, începători, sau cei care vor acțiuni reale la BVB." },
  ],
  riskWarning: "80% din conturile investitorilor de retail pierd bani atunci când tranzacționează CFD-uri cu acest furnizor.",
};

export default function Plus500ReviewPage() {
  return <BrokerReviewContent data={DATA} />;
}

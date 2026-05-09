import type { Metadata } from "next";
import { BrokerReviewContent } from "@/components/reviews/BrokerReviewContent";

export const metadata: Metadata = {
  title: "Review eToro România 2026 — Copy Trading, Comisioane | GhidBursa.ro",
  description: "Review complet eToro 2026. Social trading, copy trading, comisioane, avantaje și dezavantaje.",
};

const DATA = {
  name: "eToro",
  slug: "etoro",
  score: 8.0,
  logoUrl: "/logos/etoro.svg",
  verdict: "eToro este liderul mondial în social trading — poți copia portofoliile investitorilor de succes automat. Comision 0% pe acțiuni (spread inclus), dar taxele de conversie valutară (0.5%) și retragere ($5) pot aduna costuri.",
  scores: [
    { label: "Comisioane", score: 7.5 },
    { label: "Platformă", score: 8.5 },
    { label: "Siguranță", score: 8.5 },
    { label: "Copy Trading", score: 9.5 },
    { label: "Ofertă instrumente", score: 8.0 },
    { label: "Ușurință utilizare", score: 9.0 },
  ],
  pros: [
    "Copy Trading — copiezi investitori de succes automat",
    "Comunitate socială cu milioane de traderi",
    "Acțiuni reale fără comision (spread inclus)",
    "Smart Portfolios — portofolii tematice gestionate",
    "Reglementat CySEC + FCA + ASIC",
    "Acces la crypto, acțiuni, ETF-uri, mărfuri",
    "Interfață modernă, foarte ușor de folosit",
  ],
  cons: [
    "Taxă conversie valutară 0.5% (contul e în USD)",
    "Taxă retragere $5 per operațiune",
    "Acces BVB limitat — puține acțiuni românești",
    "Depozit minim $50",
    "Spread-uri mai mari decât competitorii",
    "Taxă inactivitate $10/lună (12 luni)",
  ],
  commissions: [
    { type: "Acțiuni reale", fee: "0% (spread inclus)", note: "Fără levier", highlight: true },
    { type: "CFD Acțiuni", fee: "Spread variabil", note: "Cu levier", highlight: false },
    { type: "Crypto", fee: "1% spread", note: "Bitcoin, Ethereum etc.", highlight: false },
    { type: "Forex", fee: "De la 1 pip", note: "Perechi majore", highlight: false },
    { type: "Conversie valutară", fee: "0.5%", note: "Contul e în USD", highlight: false },
    { type: "Depozit", fee: "0%", note: "Minim $50", highlight: false },
    { type: "Retragere", fee: "$5", note: "Per operațiune, minim $30", highlight: false },
    { type: "Inactivitate", fee: "$10/lună", note: "După 12 luni", highlight: false },
  ],
  facts: [
    { key: "Fondat", val: "2007, Israel" },
    { key: "Reglementat", val: "CySEC + FCA ✓", good: true },
    { key: "Depozit minim", val: "$50" },
    { key: "Copy Trading", val: "Da — lider mondial ✓", good: true },
    { key: "Acces BVB", val: "Limitat ✗", good: false },
    { key: "Crypto", val: "Da ✓", good: true },
    { key: "Protecție fonduri", val: "€20.000 ICF", good: true },
  ],
  sections: [
    { id: "cine", title: "Ce este eToro?", content: "eToro este o platformă de social trading fondată în 2007, cu peste 30 milioane de utilizatori. Este cel mai mare network de investiții sociale din lume. Permite atât cumpărarea de acțiuni reale cât și tranzacționarea CFD-urilor." },
    { id: "copy", title: "Copy Trading — Funcția principală", content: "Copy Trading permite copierea automată a tranzacțiilor altor investitori. Alegi un investitor cu rezultate bune, aloci o sumă, și portofoliul tău se mișcă identic cu al lui. Poți copia până la 100 de investitori simultan." },
    { id: "siguranta", title: "Siguranță și reglementare", content: "Reglementat CySEC (UE), FCA (UK), ASIC (Australia). Fonduri segregate, protecție ICF €20.000 pentru clienți UE. Companie cu peste 15 ani de activitate." },
    { id: "pentru-cine", title: "Pentru cine este potrivit?", content: "Ideal pentru începători care vor să învețe copiind investitori experimentați, sau pentru cei interesați de crypto + acțiuni într-un singur loc. NU este potrivit pentru investitori activi pe BVB sau traderi care vor comisioane mici." },
  ],
  riskWarning: "CFD-urile sunt instrumente complexe și implică un risc ridicat de a pierde bani rapid din cauza efectului de levier. 51% din conturile investitorilor retail pierd bani cu eToro.",
};

export default function EtoroReviewPage() {
  return <BrokerReviewContent data={DATA} />;
}

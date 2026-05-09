import type { Metadata } from "next";
import { BrokerReviewContent } from "@/components/reviews/BrokerReviewContent";

export const metadata: Metadata = {
  title: "Review Interactive Brokers România 2026 — Comisioane, Avantaje | GhidBursa.ro",
  description: "Review complet Interactive Brokers 2026. Acces BVB + 150 piețe globale, comisioane mici, TWS. Pentru investitorul avansat.",
};

const DATA = {
  name: "Interactive Brokers",
  slug: "ibkr",
  score: 7.8,
  logoUrl: "https://www.interactivebrokers.com/images/web/icon-ibkr-mobile-app.png",
  verdict: "Interactive Brokers este cel mai avansat broker disponibil în România. Oferă acces la BVB cu acțiuni principale, plus 150+ piețe globale, opțiuni, futures, obligațiuni. Comisioane foarte mici, dar platforma TWS poate fi intimidantă pentru începători.",
  scores: [
    { label: "Comisioane", score: 8.0 },
    { label: "Platformă", score: 7.2 },
    { label: "Siguranță", score: 9.5 },
    { label: "Suport clienți", score: 6.5 },
    { label: "Ofertă instrumente", score: 9.8 },
    { label: "Ușurință utilizare", score: 5.8 },
  ],
  pros: [
    "Acces la 150+ piețe globale, inclusiv BVB",
    "Comisioane foarte mici (0.05% min €1.25 pe BVB)",
    "Instrumente avansate: opțiuni, futures, obligațiuni, forex",
    "Reglementat SEC + FCA + CySEC — cel mai solid profil",
    "Protecție SIPC $500.000 (cont US) sau €20.000 (UE)",
    "Rapoarte fiscale detaliate, inclusiv pentru ANAF",
    "Dobândă competitivă la cash neinvestit",
    "Acces la acțiuni fracționate pe piețele US",
  ],
  cons: [
    "Interfața TWS este complexă și intimidantă",
    "Depozit minim recomandat $10.000+",
    "Suport clienți mai lent decât competitorii",
    "Comision de inactivitate eliminat dar fees rămân complexe",
    "Nu are cont demo ușor accesibil",
    "Curba de învățare abruptă",
  ],
  commissions: [
    { type: "Acțiuni BVB", fee: "0.05% (min €1.25)", note: "Comision fix foarte mic", highlight: true },
    { type: "Acțiuni US", fee: "$0.005/acțiune", note: "Min $1, max 1% din tranzacție", highlight: true },
    { type: "Acțiuni Europa", fee: "0.05% (min €1.25)", note: "Variate per bursă", highlight: false },
    { type: "ETF-uri", fee: "Ca acțiunile", note: "Aceleași comisioane ca acțiunile", highlight: false },
    { type: "Opțiuni US", fee: "$0.65/contract", note: "Fără minimum", highlight: false },
    { type: "Forex", fee: "0.2 bps", note: "Min $2 per tranzacție", highlight: false },
    { type: "Depozit", fee: "0%", note: "Transfer bancar gratuit", highlight: false },
    { type: "Retragere", fee: "1 gratuită/lună", note: "€8 ulterior", highlight: false },
  ],
  facts: [
    { key: "Fondat", val: "1978, SUA" },
    { key: "Reglementat", val: "SEC+FCA+CySEC ✓", good: true },
    { key: "Depozit minim", val: "$0 (rec. $10k)", good: false },
    { key: "Comision BVB", val: "0.05% min €1.25", good: true },
    { key: "Acces BVB", val: "Da (acțiuni princ.) ✓", good: true },
    { key: "Piețe globale", val: "150+ ✓", good: true },
    { key: "Opțiuni/Futures", val: "Da ✓", good: true },
    { key: "Protecție fonduri", val: "$500k SIPC", good: true },
  ],
  sections: [
    {
      id: "cine",
      title: "Cine este Interactive Brokers?",
      content: "Interactive Brokers (IBKR) este un broker american fondat în 1978 de Thomas Peterffy, listat la NASDAQ. Este considerat cel mai profesional broker retail din lume, cu acces la peste 150 de piețe din 33 de țări. Gestionează active de peste $400 miliarde.",
    },
    {
      id: "platforma",
      title: "Platforma TWS și IBKR Mobile",
      content: "Trader Workstation (TWS) este platforma desktop — extrem de puternică dar complexă. IBKR Mobile este varianta simplificată pentru telefon, mult mai accesibilă. Client Portal (web) oferă un compromis bun. Pentru investitorul avansat, TWS oferă scanere, analiza opțiunilor, grafice avansate și execuție algoritmică.",
    },
    {
      id: "bvb",
      title: "IBKR și BVB — Ce poți tranzacționa?",
      content: "IBKR oferă acces la acțiunile principale de pe BVB: TLV, SNP, H2O, BRD, SNG, TGN, SNN, FP. Comisionul este de 0.05% (min €1.25). Nu are acces la piața AeRO sau la toate companiile BVB, doar la cele mai lichide.",
    },
    {
      id: "siguranta",
      title: "Siguranță și reglementare",
      content: "IBKR are cel mai solid profil de reglementare: SEC (SUA), FCA (UK), CySEC (UE), plus alte autorități locale. Listat public la NASDAQ (ticker: IBKR). Protecție SIPC $500.000 pentru conturile US, €20.000 ICF pentru UE. Fonduri segregate, capital propriu de peste $10 miliarde.",
    },
    {
      id: "pentru-cine",
      title: "Pentru cine este potrivit IBKR?",
      content: "IBKR este ideal pentru: investitori cu experiență care vor acces global, traderi de opțiuni/futures, portofolii mari ($10.000+), investitori care vor rapoarte fiscale detaliate. NU este potrivit pentru: începători, sume mici sub $1.000, sau cei care vor o platformă simplă.",
    },
  ],
  riskWarning: "Investițiile în valori mobiliare implică riscuri. Capital în pericol. Performanțele trecute nu garantează rezultate viitoare.",
};

export default function IBKRReviewPage() {
  return <BrokerReviewContent data={DATA} />;
}

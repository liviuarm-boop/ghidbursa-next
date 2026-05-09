import type { Metadata } from "next";
import { BrokerReviewContent } from "@/components/reviews/BrokerReviewContent";

export const metadata: Metadata = {
  title: "Review Trading 212 România 2026 — Comisioane, Avantaje | GhidBursa.ro",
  description: "Review complet Trading 212 România 2026. Zero comision, acțiuni fracționate, dobândă la cash. Avantaje, dezavantaje și comparație.",
};

const DATA = {
  name: "Trading 212",
  slug: "trading212",
  score: 8.6,
  logoUrl: "/logos/trading212.svg",
  verdict: "Trading 212 este o alegere excelentă pentru investitorii care vor zero comision fără plafon de volum și posibilitatea de a cumpăra acțiuni fracționate de la $1. Platforma este modernă, ușor de folosit și reglementată FCA (UK).",
  scores: [
    { label: "Comisioane", score: 9.5 },
    { label: "Platformă", score: 8.8 },
    { label: "Siguranță", score: 8.5 },
    { label: "Suport clienți", score: 7.8 },
    { label: "Ofertă instrumente", score: 8.2 },
    { label: "Ușurință utilizare", score: 9.2 },
  ],
  pros: [
    "Comision 0% la acțiuni și ETF-uri — fără plafon de volum",
    "Acțiuni fracționate de la $1 — investești oricât",
    "Dobândă la cash neinvestit (până la 5.2% EUR/GBP)",
    "Reglementat FCA (UK) — protecție FSCS £85.000",
    "Funcția Pies — portofolii automate echilibrate",
    "Interfață foarte intuitivă, ideală pentru începători",
    "Fără depozit minim",
  ],
  cons: [
    "Nu are acces direct la BVB (disponibil doar prin acțiuni europene)",
    "Nu oferă acces la opțiuni sau futures",
    "Suport limitat în limba română",
    "ISA disponibil doar pentru rezidenți UK",
    "Fără cont demo pe durata nelimitată",
  ],
  commissions: [
    { type: "Acțiuni reale", fee: "0%", note: "Fără plafon de volum", highlight: true },
    { type: "ETF-uri", fee: "0%", note: "Peste 200 ETF-uri disponibile", highlight: true },
    { type: "Acțiuni fracționate", fee: "0%", note: "De la $1 per investiție", highlight: true },
    { type: "CFD acțiuni", fee: "Spread variabil", note: "Comision inclus în spread", highlight: false },
    { type: "Forex CFD", fee: "Spread de la 0.5 pip", note: "Perechi majore", highlight: false },
    { type: "Depozit", fee: "0%", note: "Card, transfer, Google/Apple Pay", highlight: false },
    { type: "Retragere", fee: "0%", note: "Gratuit, oricând", highlight: false },
    { type: "Conversie valutară", fee: "0.15%", note: "La tranzacții în altă monedă", highlight: false },
  ],
  facts: [
    { key: "Fondat", val: "2004, UK" },
    { key: "Reglementat", val: "FCA (UK) ✓", good: true },
    { key: "Depozit minim", val: "Fără minim ✓", good: true },
    { key: "Comision acțiuni", val: "0% (fără plafon)", good: true },
    { key: "Acces BVB", val: "Indirect ✗", good: false },
    { key: "Acțiuni fracționate", val: "Da ✓", good: true },
    { key: "Dobândă cash", val: "Până la 5.2%", good: true },
    { key: "Protecție fonduri", val: "£85.000 FSCS", good: true },
  ],
  sections: [
    {
      id: "cine",
      title: "Cine este Trading 212?",
      content: "Trading 212 este un broker fintech fondat în 2004, cu sediul în Londra, reglementat de FCA (Financial Conduct Authority). A fost primul broker din Europa care a oferit comision zero pe acțiuni, cu mult înainte de alții. Are peste 2 milioane de conturi deschise și este disponibil în majoritatea țărilor UE, inclusiv România.",
    },
    {
      id: "platforma",
      title: "Platforma Trading 212 — Invest & CFD",
      content: "Trading 212 are două secțiuni principale: Invest (acțiuni reale, ETF-uri, acțiuni fracționate) și CFD (tranzacționare cu efect de levier). Interfața este una dintre cele mai curate din industrie — ideală pentru începători. Funcția AutoInvest permite investiții automate recurente, iar Pies oferă portofolii custom echilibrate automat.",
    },
    {
      id: "fractionate",
      title: "Acțiuni fracționate — Investești de la $1",
      content: "Unul din cele mai mari avantaje: poți cumpăra fracțiuni de acțiuni. Vrei Amazon la $3.400? Poți cumpăra cu doar $1 și deții o fracțiune. Acest lucru face investiția accesibilă și permite diversificarea chiar și cu sume foarte mici.",
    },
    {
      id: "dobanda",
      title: "Dobândă la cash neinvestit",
      content: "Trading 212 oferă dobândă la banii neinvestiți din contul Invest: până la 5.2% pe EUR/GBP. Banii sunt investiți automat în fonduri monetare de calitate. Este o funcție rară în rândul brokerilor retail.",
    },
    {
      id: "siguranta",
      title: "Siguranță și reglementare",
      content: "Reglementat de FCA (UK) și CySEC (Cipru). Fonduri segregate. Protecție FSCS până la £85.000 pentru clienți UK. Pentru clienții UE (inclusiv România), fondurile sunt protejate prin schema de compensare CySEC (€20.000).",
    },
    {
      id: "pentru-cine",
      title: "Pentru cine este potrivit Trading 212?",
      content: "Trading 212 este ideal pentru: investitori care vor zero comision fără restricții de volum, cei care vor acțiuni fracționate, începători care apreciază o interfață simplă, și investitori care vor dobândă la cash. Nu este potrivit dacă ai nevoie de acces direct la BVB sau de instrumente avansate (opțiuni, futures).",
    },
  ],
  riskWarning: "CFD-urile sunt instrumente complexe și au un risc ridicat de a pierde rapid bani din cauza efectului de levier. 83% din conturile investitorilor de retail pierd bani cu acest furnizor.",
};

export default function Trading212ReviewPage() {
  return <BrokerReviewContent data={DATA} />;
}

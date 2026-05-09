// ══════════════════════════════════════════════
// GHIDBURSA — Detailed Broker Data for /brokeri
// ══════════════════════════════════════════════

import type { BrokerKey } from "./constants";

export interface BrokerDetailedStats {
  comisionBVB: { value: string; color: "green" | "amber" | "red" | "text" };
  depozitMinim: { value: string; color: "green" | "amber" | "red" | "text" };
  accesBVB: { value: string; color: "green" | "amber" | "red" | "text" };
  reglementat: { value: string; color: "green" | "amber" | "red" | "text" };
}

export interface BrokerScore {
  total: number;
  bars: { label: string; width: number }[];
}

export interface BrokerCardData {
  key: BrokerKey;
  filterTags: string[];
  stats: BrokerDetailedStats;
  score: BrokerScore;
}

export const BROKER_DETAILS: BrokerCardData[] = [
  {
    key: "xtb",
    filterTags: ["bvb", "incepatori", "international", "crypto"],
    stats: {
      comisionBVB: { value: "0% (sub €100k/lună)", color: "green" },
      depozitMinim: { value: "Fără minim", color: "green" },
      accesBVB: { value: "Parțial (~30 companii)", color: "amber" },
      reglementat: { value: "CySEC + ASF", color: "green" },
    },
    score: {
      total: 9.4,
      bars: [
        { label: "Comisioane", width: 98 },
        { label: "Platformă", width: 95 },
        { label: "Siguranță", width: 96 },
      ],
    },
  },
  {
    key: "trading212",
    filterTags: ["bvb", "incepatori", "international", "crypto"],
    stats: {
      comisionBVB: { value: "0% — fără plafon volum", color: "green" },
      depozitMinim: { value: "Fără minim", color: "green" },
      accesBVB: { value: "Acțiuni fracționate de la 1 EUR", color: "green" },
      reglementat: { value: "FCA + CySEC", color: "green" },
    },
    score: {
      total: 8.6,
      bars: [
        { label: "Comisioane", width: 100 },
        { label: "Platformă", width: 90 },
        { label: "Dobândă cash", width: 92 },
      ],
    },
  },
  {
    key: "ibkr",
    filterTags: ["bvb", "international", "avansat"],
    stats: {
      comisionBVB: { value: "0.05%, min €1.25", color: "green" },
      depozitMinim: { value: "$0 (rec. $10k+)", color: "amber" },
      accesBVB: { value: "Da (acțiuni principale)", color: "green" },
      reglementat: { value: "SEC + FCA + CySEC", color: "green" },
    },
    score: {
      total: 7.8,
      bars: [
        { label: "Comisioane", width: 95 },
        { label: "Siguranță", width: 99 },
        { label: "Ușurință", width: 45 },
      ],
    },
  },
  {
    key: "plus500",
    filterTags: ["international", "avansat"],
    stats: {
      comisionBVB: { value: "Spread (fără comision)", color: "amber" },
      depozitMinim: { value: "$100", color: "amber" },
      accesBVB: { value: "Exclusiv CFD", color: "amber" },
      reglementat: { value: "FCA + CySEC + ASIC", color: "green" },
    },
    score: {
      total: 8.9,
      bars: [
        { label: "Platformă", width: 90 },
        { label: "Siguranță", width: 95 },
        { label: "Potrivit long-term", width: 30 },
      ],
    },
  },
  {
    key: "etoro",
    filterTags: ["incepatori", "international", "crypto"],
    stats: {
      comisionBVB: { value: "0% (spread inclus)", color: "green" },
      depozitMinim: { value: "$50", color: "amber" },
      accesBVB: { value: "Limitat", color: "red" },
      reglementat: { value: "CySEC + FCA", color: "green" },
    },
    score: {
      total: 8.0,
      bars: [
        { label: "Copy Trading", width: 100 },
        { label: "Platformă", width: 88 },
        { label: "BVB acces", width: 40 },
      ],
    },
  },
];

// ── Filter Tags ──
export const FILTER_TAGS = [
  { id: "all", label: "Toți brokerii" },
  { id: "bvb", label: "BVB complet" },
  { id: "incepatori", label: "Începători" },
  { id: "international", label: "Internațional" },
  { id: "crypto", label: "Crypto" },
  { id: "avansat", label: "Investitori avansați" },
] as const;

// ── Comparison Table ──
export interface ComparisonRow {
  label: string;
  values: Record<BrokerKey, { text: string; type: "best" | "check" | "cross" | "partial" | "text" | "worst" }>;
}

export interface ComparisonSection {
  title: string;
  rows: ComparisonRow[];
}

export const COMPARISON_TABLE: ComparisonSection[] = [
  {
    title: "Comisioane",
    rows: [
      {
        label: "Comision acțiuni BVB",
        values: {
          xtb: { text: "0%*", type: "best" },
          trading212: { text: "0%", type: "best" },
          etoro: { text: "Spread", type: "partial" },
          plus500: { text: "Spread CFD", type: "partial" },
          ibkr: { text: "0.05%+€1.25", type: "text" },
        },
      },
      {
        label: "Comision acțiuni US",
        values: {
          xtb: { text: "0%*", type: "best" },
          trading212: { text: "0%", type: "best" },
          etoro: { text: "Spread", type: "partial" },
          plus500: { text: "Spread CFD", type: "partial" },
          ibkr: { text: "$0.005/acț", type: "best" },
        },
      },
      {
        label: "Depozit minim",
        values: {
          xtb: { text: "Fără", type: "best" },
          trading212: { text: "Fără", type: "best" },
          etoro: { text: "$50", type: "text" },
          plus500: { text: "$100", type: "text" },
          ibkr: { text: "$0", type: "text" },
        },
      },
      {
        label: "Taxă retragere",
        values: {
          xtb: { text: "0 (1/lună)", type: "best" },
          trading212: { text: "0%", type: "best" },
          etoro: { text: "$5/retragere", type: "text" },
          plus500: { text: "0%", type: "best" },
          ibkr: { text: "Variabil", type: "text" },
        },
      },
      {
        label: "Taxă inactivitate",
        values: {
          xtb: { text: "€10/lună*", type: "text" },
          trading212: { text: "Nu", type: "best" },
          etoro: { text: "$10/lună*", type: "text" },
          plus500: { text: "$10/3luni", type: "worst" },
          ibkr: { text: "Nu", type: "best" },
        },
      },
      {
        label: "Dobândă cash neutilizat",
        values: {
          xtb: { text: "Da — 3.4% EUR", type: "best" },
          trading212: { text: "Da — 4.2% EUR", type: "best" },
          etoro: { text: "Nu", type: "worst" },
          plus500: { text: "Nu", type: "worst" },
          ibkr: { text: "Da — 4%+ USD", type: "best" },
        },
      },
    ],
  },
  {
    title: "Acces piețe",
    rows: [
      {
        label: "BVB Main Market",
        values: {
          xtb: { text: "Parțial", type: "partial" },
          trading212: { text: "Parțial", type: "partial" },
          etoro: { text: "Parțial", type: "partial" },
          plus500: { text: "✗ CFD", type: "cross" },
          ibkr: { text: "✓", type: "check" },
        },
      },
      {
        label: "Piața AeRO (companii mici)",
        values: {
          xtb: { text: "✗", type: "cross" },
          trading212: { text: "✗", type: "cross" },
          etoro: { text: "✗", type: "cross" },
          plus500: { text: "✗", type: "cross" },
          ibkr: { text: "✗", type: "cross" },
        },
      },
      {
        label: "Titluri de stat Fidelis",
        values: {
          xtb: { text: "✗", type: "cross" },
          trading212: { text: "✗", type: "cross" },
          etoro: { text: "✗", type: "cross" },
          plus500: { text: "✗", type: "cross" },
          ibkr: { text: "✗", type: "cross" },
        },
      },
      {
        label: "Acțiuni US (NYSE/NASDAQ)",
        values: {
          xtb: { text: "✓", type: "check" },
          trading212: { text: "✓", type: "check" },
          etoro: { text: "✓", type: "check" },
          plus500: { text: "CFD", type: "partial" },
          ibkr: { text: "✓", type: "check" },
        },
      },
      {
        label: "ETF-uri globale",
        values: {
          xtb: { text: "✓ 300+", type: "check" },
          trading212: { text: "✓ 1000+", type: "check" },
          etoro: { text: "✓", type: "check" },
          plus500: { text: "CFD", type: "partial" },
          ibkr: { text: "✓ 1000+", type: "check" },
        },
      },
      {
        label: "Criptomonede",
        values: {
          xtb: { text: "CFD", type: "partial" },
          trading212: { text: "✓ Real", type: "check" },
          etoro: { text: "✓ Real", type: "check" },
          plus500: { text: "CFD", type: "partial" },
          ibkr: { text: "✓", type: "check" },
        },
      },
    ],
  },
  {
    title: "Platformă și funcții",
    rows: [
      {
        label: "Cont demo gratuit",
        values: {
          xtb: { text: "✓ €100k", type: "check" },
          trading212: { text: "Parțial", type: "partial" },
          etoro: { text: "✓ $100k", type: "check" },
          plus500: { text: "✓ nelimitat", type: "check" },
          ibkr: { text: "✓", type: "check" },
        },
      },
      {
        label: "Aplicație mobilă",
        values: {
          xtb: { text: "✓ 4.7★", type: "check" },
          trading212: { text: "✓ 4.8★", type: "check" },
          etoro: { text: "✓ 4.5★", type: "check" },
          plus500: { text: "✓ 4.6★", type: "check" },
          ibkr: { text: "✓ 4.2★", type: "check" },
        },
      },
      {
        label: "Copy Trading",
        values: {
          xtb: { text: "✗", type: "cross" },
          trading212: { text: "✗", type: "cross" },
          etoro: { text: "✓ Complet", type: "check" },
          plus500: { text: "✗", type: "cross" },
          ibkr: { text: "✗", type: "cross" },
        },
      },
      {
        label: "Date BVB live incluse",
        values: {
          xtb: { text: "15 min delay", type: "partial" },
          trading212: { text: "15 min delay", type: "partial" },
          etoro: { text: "15 min delay", type: "partial" },
          plus500: { text: "✗", type: "cross" },
          ibkr: { text: "Contra cost", type: "partial" },
        },
      },
      {
        label: "Platformă în română",
        values: {
          xtb: { text: "✓", type: "check" },
          trading212: { text: "✓", type: "check" },
          etoro: { text: "✓", type: "check" },
          plus500: { text: "✓", type: "check" },
          ibkr: { text: "✗", type: "cross" },
        },
      },
    ],
  },
  {
    title: "Siguranță și reglementare",
    rows: [
      {
        label: "Reglementare",
        values: {
          xtb: { text: "CySEC+ASF+KNF", type: "text" },
          trading212: { text: "FCA+CySEC", type: "text" },
          etoro: { text: "CySEC+FCA", type: "text" },
          plus500: { text: "FCA+CySEC+ASIC", type: "text" },
          ibkr: { text: "SEC+FCA+CySEC", type: "text" },
        },
      },
      {
        label: "Protecție fonduri",
        values: {
          xtb: { text: "€20.000", type: "text" },
          trading212: { text: "£85.000", type: "text" },
          etoro: { text: "€20.000", type: "text" },
          plus500: { text: "€20.000", type: "text" },
          ibkr: { text: "$500.000", type: "text" },
        },
      },
      {
        label: "Companie publică/listată",
        values: {
          xtb: { text: "✓ WSE", type: "check" },
          trading212: { text: "✗", type: "cross" },
          etoro: { text: "✓ NASDAQ", type: "check" },
          plus500: { text: "✓ LSE", type: "check" },
          ibkr: { text: "✓ NASDAQ", type: "check" },
        },
      },
    ],
  },
];

// ── Score totals for the comparison table footer ──
export const BROKER_SCORES: Record<BrokerKey, { total: number; color: string }> = {
  xtb: { total: 9.4, color: "var(--color-accent)" },
  trading212: { total: 8.6, color: "var(--color-green)" },
  etoro: { total: 8.0, color: "#6C8EFF" },
  plus500: { total: 7.6, color: "var(--color-gold)" },
  ibkr: { total: 7.2, color: "var(--color-text-secondary)" },
};

// ── Use Case Cards ──
export interface UseCaseCard {
  title: string;
  brokerLabel: string;
  brokerColor: string;
  description: string;
}

export const USE_CASES: UseCaseCard[] = [
  {
    title: "Începător, primii pași",
    brokerLabel: "→ XTB",
    brokerColor: "var(--color-accent)",
    description: "Cont demo €100k, conținut educativ integrat, comision 0%, platformă intuitivă. Cel mai mic risc de erori costisitoare.",
  },
  {
    title: "Vrei 0% comision fără limite",
    brokerLabel: "→ Trading 212",
    brokerColor: "var(--color-green)",
    description: "Comision 0% indiferent de volum, acțiuni fracționate de la 1 EUR și dobândă ~4% pe cash neutilizat.",
  },
  {
    title: "Portofoliu diversificat global",
    brokerLabel: "→ XTB",
    brokerColor: "var(--color-accent)",
    description: "Comision 0% pe NYSE, NASDAQ, burse europene + BVB. Dacă vrei Apple + SNP cu costuri minime.",
  },
  {
    title: "Vrei copy trading",
    brokerLabel: "→ eToro",
    brokerColor: "#6C8EFF",
    description: "Copiezi automat investitori verificați. Ideal dacă nu ai timp să analizezi individual fiecare acțiune.",
  },
  {
    title: "Trading activ pe indici și materii prime",
    brokerLabel: "→ Plus500",
    brokerColor: "var(--color-gold)",
    description: "Platformă CFD simplă, listată la Londra. Indici globali, forex, materii prime — pentru traderi activi. Atenție: CFD-urile implică risc ridicat.",
  },
  {
    title: "Strategie completă recomandată",
    brokerLabel: "→ XTB + Trading 212",
    brokerColor: "var(--color-accent)",
    description: "XTB pentru acțiuni BVB și ETF-uri globale. Trading 212 pentru acțiuni US/EU fracționate și dobândă pe cash. Ambele la 0% comision.",
  },
];

// ══════════════════════════════════════════════
// GHIDBURSA — Shared Constants & Data
// ══════════════════════════════════════════════

// ── Navigation Links ──
export const NAV_LINKS = [
  { href: "/brokeri", label: "Brokeri" },
  { href: "/ghiduri", label: "Ghiduri" },
  { href: "/screener", label: "Screener BVB" },
  { href: "/calculatoare", label: "Calculatoare" },
  { href: "/newsletter", label: "Newsletter" },
] as const;

export const MOBILE_NAV_LINKS = [
  { href: "/", label: "Acasă" },
  ...NAV_LINKS,
  { href: "/fear-greed", label: "Sentiment BVB" },
  { href: "/fidelis-2025", label: "Fidelis 2026" },
  { href: "/glosar", label: "Glosar" },
  { href: "/despre-noi", label: "Contact" },
] as const;

// ── Affiliate Links ──
// ONLY XTB and Plus500 have working affiliate links
// Trading 212, IBKR, eToro: editorial review only — NO "Deschide cont" CTA
export const AFFILIATE_LINKS = {
  xtb: {
    href: "https://geolink.xtb.com/avhBq",
    status: "active_affiliate" as const,
    hasCTA: true,
    riskWarning: {
      ro: "75% din conturile investitorilor de retail pierd bani atunci când tranzacționează CFD-uri cu acest furnizor.",
      en: "75% of retail investor accounts lose money when trading CFDs with this provider.",
    },
  },
  plus500: {
    href: "https://www.500affiliates.com/Home.aspx?id=139468",
    status: "active_affiliate" as const,
    hasCTA: true,
    riskWarning: {
      ro: "80% din conturile investitorilor de retail pierd bani când tranzacționează CFD-uri cu acest furnizor.",
      en: "80% of retail investor accounts lose money when trading CFDs with this provider.",
    },
  },
  trading212: {
    status: "editorial_only" as const,
    hasCTA: false,
  },
  ibkr: {
    status: "editorial_only" as const,
    hasCTA: false,
  },
  etoro: {
    status: "editorial_only" as const,
    hasCTA: false,
  },
} as const;

// ── Broker Data ──
export type BrokerKey = keyof typeof AFFILIATE_LINKS;

export interface BrokerInfo {
  key: BrokerKey;
  name: string;
  rank: number;
  rankLabel: { ro: string; en: string };
  highlight: { ro: string; en: string };
  description: { ro: string; en: string };
  tags: { label: { ro: string; en: string }; variant: "accent" | "green" | "gold" | "red" | "purple" }[];
  logoUrl: string;
  feature: { ro: string; en: string };
  reviewUrl: string;
  featured?: boolean;
}

export const BROKERS: BrokerInfo[] = [
  {
    key: "xtb",
    name: "XTB",
    rank: 1,
    rankLabel: { ro: "#1 — Cel mai bun overall", en: "#1 — Best overall" },
    highlight: { ro: "✓ 0% comision acțiuni BVB", en: "✓ 0% BVB stock commission" },
    description: {
      ro: "Broker reglementat KNF + ASF, platformă xStation intuitivă, cont demo €100k gratuit. 0% comision pe acțiuni până la €100k/lună.",
      en: "KNF + ASF regulated broker, intuitive xStation platform, free €100k demo account. 0% commission on stocks up to €100k/month.",
    },
    tags: [
      { label: { ro: "0% comision", en: "0% commission" }, variant: "green" },
      { label: { ro: "xStation", en: "xStation" }, variant: "accent" },
      { label: { ro: "KNF · ASF", en: "KNF · ASF" }, variant: "gold" },
    ],
    logoUrl: "https://s3-symbol-logo.tradingview.com/xtb--600.png",
    feature: { ro: "0% comision · Reglementat KNF/ASF", en: "0% commission · KNF/ASF Regulated" },
    reviewUrl: "/xtb-review",
    featured: true,
  },
  {
    key: "trading212",
    name: "Trading 212",
    rank: 2,
    rankLabel: { ro: "#2 — Investiții fracționale", en: "#2 — Fractional investing" },
    highlight: { ro: "✓ 0% comision + dobândă la cash", en: "✓ 0% commission + interest on cash" },
    description: {
      ro: "Zero comision pe acțiuni, acțiuni fracționate de la $1, dobândă la cash neinvestit. Reglementat FCA.",
      en: "Zero commission on stocks, fractional shares from $1, interest on uninvested cash. FCA regulated.",
    },
    tags: [
      { label: { ro: "0% comision", en: "0% commission" }, variant: "green" },
      { label: { ro: "Fracționale", en: "Fractional" }, variant: "gold" },
      { label: { ro: "FCA", en: "FCA" }, variant: "accent" },
    ],
    logoUrl: "/logos/trading212.svg",
    feature: { ro: "0% comision · Acțiuni fracționate", en: "0% commission · Fractional shares" },
    reviewUrl: "/trading212-review",
  },
  {
    key: "ibkr",
    name: "Interactive Brokers",
    rank: 3,
    rankLabel: { ro: "#3 — Pentru avansați", en: "#3 — For advanced users" },
    highlight: { ro: "✓ Acces complet BVB + global", en: "✓ Full BVB + global access" },
    description: {
      ro: "Cel mai avansat broker pentru investitorul serios: acțiuni, ETF-uri, opțiuni din 150+ piețe. Comision fix foarte mic.",
      en: "The most advanced broker for serious investors: stocks, ETFs, options from 150+ markets. Very low fixed commission.",
    },
    tags: [
      { label: { ro: "BVB + Global", en: "BVB + Global" }, variant: "accent" },
      { label: { ro: "SIPC · FCA", en: "SIPC · FCA" }, variant: "gold" },
    ],
    logoUrl: "https://www.interactivebrokers.com/images/web/icon-ibkr-mobile-app.png",
    feature: { ro: "Acces global · Professional", en: "Global Access · Professional" },
    reviewUrl: "/interactive-brokers-review",
  },
  {
    key: "plus500",
    name: "Plus500",
    rank: 4,
    rankLabel: { ro: "#4 — CFD-uri", en: "#4 — CFDs" },
    highlight: { ro: "✓ Interfață simplă · CFD pe acțiuni", en: "✓ Simple interface · Stock CFDs" },
    description: {
      ro: "Platformă de trading CFD reglementată FCA/CySEC. Interfață intuitivă, spread-uri competitive pe acțiuni și indici.",
      en: "FCA/CySEC regulated CFD trading platform. Intuitive interface, competitive spreads on stocks and indices.",
    },
    tags: [
      { label: { ro: "CFD", en: "CFD" }, variant: "red" },
      { label: { ro: "FCA · CySEC", en: "FCA · CySEC" }, variant: "gold" },
    ],
    logoUrl: "https://s3-symbol-logo.tradingview.com/plus500--600.png",
    feature: { ro: "CFD · Interfață simplă", en: "CFD · Simple interface" },
    reviewUrl: "/plus500-review",
  },
  {
    key: "etoro",
    name: "eToro",
    rank: 5,
    rankLabel: { ro: "#5 — Social trading", en: "#5 — Social trading" },
    highlight: { ro: "✓ Copy Trading · Comunitate", en: "✓ Copy Trading · Community" },
    description: {
      ro: "Platformă de social trading cu funcție de copy: urmărești investitori experimentați și copiezi portofoliul lor automat.",
      en: "Social trading platform with copy function: follow experienced investors and copy their portfolio automatically.",
    },
    tags: [
      { label: { ro: "Social Trading", en: "Social Trading" }, variant: "purple" },
      { label: { ro: "CySEC", en: "CySEC" }, variant: "gold" },
    ],
    logoUrl: "/logos/etoro.svg",
    feature: { ro: "Copy Trading · Social", en: "Copy Trading · Social" },
    reviewUrl: "/etoro-review",
  },
];

// ── Top Stocks (Mini Screener) ──
export interface StockPreview {
  ticker: string;
  name: string;
  sector: string;
  divYield: string;
  pe: string;
  logoUrl: string;
  href: string;
}

export const TOP_STOCKS: StockPreview[] = [
  { ticker: "SNP", name: "OMV Petrom", sector: "Energie", divYield: "7.1%", pe: "4.8x", logoUrl: "https://s3-symbol-logo.tradingview.com/omv-petrom-sa-reg-s--600.png", href: "/actiune/snp" },
  { ticker: "TLV", name: "Banca Transilvania", sector: "Banking", divYield: "4.8%", pe: "8.2x", logoUrl: "https://s3-symbol-logo.tradingview.com/banca-transilvania-cluj-ron1000--600.png", href: "/actiune/tlv" },
  { ticker: "H2O", name: "Hidroelectrica", sector: "Utilități", divYield: "4.9%", pe: "11.2x", logoUrl: "https://s3-symbol-logo.tradingview.com/speeh-hidroelectrica-sa--600.png", href: "/actiune/h2o" },
  { ticker: "SNG", name: "Romgaz", sector: "Energie", divYield: "6.8%", pe: "5.1x", logoUrl: "https://s3-symbol-logo.tradingview.com/societatea-national-gdr-regs--600.png", href: "/actiune/sng" },
  { ticker: "TGN", name: "Transgaz", sector: "Utilități", divYield: "9.8%", pe: "6.3x", logoUrl: "https://s3-symbol-logo.tradingview.com/sntgn-transgaz-medias--600.png", href: "/actiune/tgn" },
];

// ── Tools Data ──
export interface ToolInfo {
  name: { ro: string; en: string };
  description: { ro: string; en: string };
  href: string;
  cta: { ro: string; en: string };
  icon: string;
  badge?: { label: { ro: string; en: string }; variant: "accent" | "green" | "gold" };
  iconBg: string;
}

export const TOOLS: ToolInfo[] = [
  {
    name: { ro: "Screener BVB", en: "BVB Screener" },
    description: {
      ro: "Filtrează cele 20 companii principale după sector, dividend yield și P/E. Prețuri live TradingView.",
      en: "Filter the 20 main companies by sector, dividend yield and P/E. Live TradingView prices.",
    },
    href: "/screener",
    cta: { ro: "Deschide screener →", en: "Open screener →" },
    icon: "bar-chart-3",
    badge: { label: { ro: "Live", en: "Live" }, variant: "accent" },
    iconBg: "rgba(0,212,255,0.1)",
  },
  {
    name: { ro: "Fear & Greed BVB", en: "BVB Fear & Greed" },
    description: {
      ro: "Indicele de sentiment al pieței românești, calculat zilnic din momentum BET, volatilitate și market breadth.",
      en: "The sentiment index of the Romanian market, calculated daily from BET momentum, volatility and market breadth.",
    },
    href: "/fear-greed",
    cta: { ro: "Vezi sentimentul →", en: "View sentiment →" },
    icon: "target",
    badge: { label: { ro: "Unic", en: "Unique" }, variant: "gold" },
    iconBg: "rgba(255,184,0,0.1)",
  },
  {
    name: { ro: "Calculatoare", en: "Calculators" },
    description: {
      ro: "Calculator dividend, CAGR/DCA, comparator portofolii și simulator BVB vs Fidelis vs depozite.",
      en: "Dividend calculator, CAGR/DCA, portfolio comparator and BVB vs Fidelis vs deposits simulator.",
    },
    href: "/calculatoare",
    cta: { ro: "Calculează →", en: "Calculate →" },
    icon: "calculator",
    badge: { label: { ro: "4 calculatoare", en: "4 calculators" }, variant: "green" },
    iconBg: "rgba(0,255,148,0.1)",
  },
  {
    name: { ro: "Simulator investiții", en: "Investment Simulator" },
    description: {
      ro: "BVB vs Fidelis vs Depozite vs Aur. Compară performanța istorică ajustată la inflație.",
      en: "BVB vs Fidelis vs Deposits vs Gold. Compare historical performance adjusted for inflation.",
    },
    href: "/simulator-investitii",
    cta: { ro: "Simulează →", en: "Simulate →" },
    icon: "trending-up",
    iconBg: "rgba(181,123,255,0.1)",
  },
  {
    name: { ro: "Calendar dividende", en: "Dividend Calendar" },
    description: {
      ro: "Date ex-dividend și plată pentru toate companiile BVB. Actualizat din Yahoo Finance.",
      en: "Ex-dividend and payment dates for all BVB companies. Updated from Yahoo Finance.",
    },
    href: "/calendar-dividende",
    cta: { ro: "Vezi calendarul →", en: "View calendar →" },
    icon: "calendar",
    iconBg: "rgba(255,77,109,0.1)",
  },
  {
    name: { ro: "Analiză fundamentală", en: "Fundamental Analysis" },
    description: {
      ro: "Cum citești P/E, P/B, ROE, EPS — ghid complet cu exemple reale din companii BVB.",
      en: "How to read P/E, P/B, ROE, EPS — complete guide with real examples from BVB companies.",
    },
    href: "/analiza-fundamentala",
    cta: { ro: "Citește ghidul →", en: "Read the guide →" },
    icon: "book-open",
    badge: { label: { ro: "Educație", en: "Education" }, variant: "accent" },
    iconBg: "rgba(0,212,255,0.08)",
  },
];

// ── Guides Data ──
export interface GuideInfo {
  title: { ro: string; en: string };
  description: { ro: string; en: string };
  category: { ro: string; en: string };
  categoryColor: "accent" | "green" | "gold";
  href: string;
}

export const GUIDES: GuideInfo[] = [
  {
    title: { ro: "Cum să investești la BVB în 2026", en: "How to invest in BVB in 2026" },
    description: { ro: "De la deschidere cont la primul ordin. Tot ce trebuie să știi pentru a începe.", en: "From opening an account to the first order. Everything you need to know to start." },
    category: { ro: "Ghid investiții", en: "Investment Guide" },
    categoryColor: "accent",
    href: "/cum-investesti-bvb",
  },
  {
    title: { ro: "Investiții pentru începători", en: "Investing for beginners" },
    description: { ro: "Ghid pentru începători în România: fond de siguranță, broker, ETF-uri, BVB, titluri de stat.", en: "Guide for beginners in Romania: safety fund, broker, ETFs, BVB, government bonds." },
    category: { ro: "Ghid investiții", en: "Investment Guide" },
    categoryColor: "accent",
    href: "/investitii-pentru-incepatori-romania",
  },
  {
    title: { ro: "Cum alegi un broker", en: "How to choose a broker" },
    description: { ro: "Ghid practic pentru alegerea unui broker în România: reglementare, comisioane, risc.", en: "Practical guide for choosing a broker in Romania: regulation, commissions, risk." },
    category: { ro: "Ghid investiții", en: "Investment Guide" },
    categoryColor: "gold",
    href: "/cum-alegi-broker-romania",
  },
  {
    title: { ro: "Comisioane brokeri România", en: "Broker commissions Romania" },
    description: { ro: "Compară tipurile de comisioane la brokeri: ordin, spread, FX, retragere, custodie.", en: "Compare broker commission types: order, spread, FX, withdrawal, custody." },
    category: { ro: "Comparație brokeri", en: "Broker Comparison" },
    categoryColor: "gold",
    href: "/comisioane-brokeri-romania",
  },
  {
    title: { ro: "XTB vs Trading 212", en: "XTB vs Trading 212" },
    description: { ro: "Care este cel mai bun broker pentru un investitor român la început de drum?", en: "Which is the best broker for a Romanian investor starting out?" },
    category: { ro: "Comparație brokeri", en: "Broker Comparison" },
    categoryColor: "accent",
    href: "/xtb-vs-trading212",
  },
  {
    title: { ro: "Fidelis vs Tezaur", en: "Fidelis vs Tezaur" },
    description: { ro: "Comparație între cele mai populare titluri de stat din România.", en: "Comparison between the most popular government bonds in Romania." },
    category: { ro: "Venit Fix", en: "Fixed Income" },
    categoryColor: "green",
    href: "/fidelis-vs-tezaur",
  },
  {
    title: { ro: "Titluri de stat România", en: "Romania Government Bonds" },
    description: { ro: "Ghid complet: Fidelis, Tezaur și obligațiuni de stat. Dobânzi, riscuri, cum cumperi.", en: "Complete guide: Fidelis, Tezaur and government bonds. Interest, risks, how to buy." },
    category: { ro: "Venit Fix", en: "Fixed Income" },
    categoryColor: "green",
    href: "/titluri-stat-romania",
  },
  {
    title: { ro: "Brokeri autorizați ASF", en: "ASF Authorized Brokers" },
    description: { ro: "Cum verifici dacă brokerul tău este reglementat și sigur pentru investiții.", en: "How to check if your broker is regulated and safe for investments." },
    category: { ro: "Siguranță", en: "Safety" },
    categoryColor: "gold",
    href: "/brokeri-autorizati-romania",
  },
  {
    title: { ro: "Portofoliu pentru începători", en: "Portfolio for beginners" },
    description: { ro: "Ghid de structurare a portofoliului pentru investitori la început de drum.", en: "Portfolio structuring guide for investors starting out." },
    category: { ro: "Ghid investiții", en: "Investment Guide" },
    categoryColor: "accent",
    href: "/portofoliu-incepator",
  },
  {
    title: { ro: "Fidelis 2026 — Ghid complet", en: "Fidelis 2026 — Complete Guide" },
    description: { ro: "Dobânzi, cum cumperi online, avantajul impozitului 0% și comparație cu depozitele bancare.", en: "Interest, how to buy online, 0% tax advantage and comparison with bank deposits." },
    category: { ro: "Titluri de stat", en: "Government Bonds" },
    categoryColor: "gold",
    href: "/fidelis-2025",
  },
  {
    title: { ro: "Declarația D212 ANAF pas cu pas", en: "ANAF D212 Declaration step-by-step" },
    description: { ro: "Cum declari câștigurile din acțiuni la ANAF. Termen 25 mai 2026, completare online în SPV.", en: "How to declare stock gains at ANAF. Deadline May 25, 2026, online completion in SPV." },
    category: { ro: "Fiscalitate", en: "Taxation" },
    categoryColor: "accent",
    href: "/declaratie-d212-anaf",
  },
  {
    title: { ro: "2.000 RON deducere la investiții BVB", en: "2,000 RON BVB investment deduction" },
    description: { ro: "OUG 8/2026: investițiile la BVB sunt deductibile fiscal. Cum funcționează și cum te califici.", en: "GEO 8/2026: BVB investments are tax deductible. How it works and how you qualify." },
    category: { ro: "Deducere fiscală 2026", en: "Tax Deduction 2026" },
    categoryColor: "green",
    href: "/deducere-fiscala-investitii-2026",
  },
  {
    title: { ro: "Cum citești P/E, P/B, ROE", en: "How to read P/E, P/B, ROE" },
    description: { ro: "Analiza fundamentală explicată cu exemple reale din companii BVB: TLV, SNP, H2O.", en: "Fundamental analysis explained with real examples from BVB companies: TLV, SNP, H2O." },
    category: { ro: "Analiză", en: "Analysis" },
    categoryColor: "accent",
    href: "/analiza-fundamentala",
  },
  {
    title: { ro: "Impozit pe acțiuni România 2026", en: "Romania Stock Tax 2026" },
    description: { ro: "10% impozit pe câștiguri și dividende. Cine plătește, când, cum se calculează corect.", en: "10% tax on gains and dividends. Who pays, when, how it is calculated correctly." },
    category: { ro: "Fiscalitate", en: "Taxation" },
    categoryColor: "gold",
    href: "/impozit-actiuni-anaf",
  },
  {
    title: { ro: "ETF-uri disponibile în România", en: "ETFs available in Romania" },
    description: { ro: "Ce ETF-uri pe BET sunt disponibile, pe ce bursă se tranzacționează și cum le cumperi prin XTB sau IBKR.", en: "Which BET ETFs are available, on which exchange they trade and how to buy them via XTB or IBKR." },
    category: { ro: "ETF-uri", en: "ETFs" },
    categoryColor: "green",
    href: "/etf-bet-romania",
  },
];

// ── External URLs ──
export const EXTERNAL = {
  fearGreedApi: "https://raw.githubusercontent.com/liviuarm-boop/ghidbursa-data/main/score.json",
  newsletterApi: "https://newsletter.ghidbursa.ro/subscribe",
  unsubscribeApi: "https://newsletter.ghidbursa.ro/unsubscribe",
  telegram: "https://t.me/GhidBursa",
} as const;

// ── Pain Points ──
export const PAIN_POINTS = [
  {
    quote: {
      ro: `„Plătesc comisioane, dar habar n-am cât e corect sau dacă există ceva mai bun.”`,
      en: `\"I pay commissions, but I have no idea if it's correct or if there is something better.\"`
    },
    source: { ro: "Investitor începător", en: "Beginner Investor" },
    solution: {
      ro: "Comparativ complet, 5 brokeri, comisioane reale — alegi în 5 minute",
      en: "Full comparison, 5 brokers, real commissions — choose in 5 minutes"
    },
  },
  {
    quote: {
      ro: `„Am cumpărat la preț greșit pentru că nu știam să citesc P/E-ul.”`,
      en: `\"I bought at the wrong price because I didn't know how to read the P/E.\"`
    },
    source: { ro: "Investitor intermediar", en: "Intermediate Investor" },
    solution: {
      ro: "Screener live: P/E, dividend yield, cap. bursieră — toate la un click",
      en: "Live screener: P/E, dividend yield, market cap — all just one click away"
    },
  },
  {
    quote: {
      ro: `„Văd că toți câștigă pe BVB, dar eu nu știu de unde să încep.”`,
      en: `\"I see everyone winning on BVB, but I don't know where to start.\"`
    },
    source: { ro: "Investitor precaut", en: "Cautious Investor" },
    solution: {
      ro: "Simulator cu date reale: BVB vs Fidelis vs depozit — numărul e clar",
      en: "Simulator with real data: BVB vs Fidelis vs deposit — the number is clear"
    },
  },
];

// ── BVB Stocks Data (Screener) ──
export interface StockData {
  name: string;
  ticker: string;
  price: number;
  change: number;
  sector: string;
  div: number;   // dividend yield %
  pe: number;    // price-to-earnings
  cap: number;   // market cap (mld RON)
  roe: number;   // return on equity %
  pb: number;    // price-to-book
  logoUrl: string;
}

const TV = "https://s3-symbol-logo.tradingview.com";

export const STOCKS: StockData[] = [
  { name: "OMV Petrom", ticker: "SNP", price: 0.58, change: -0.27, sector: "Energie", div: 7.1, pe: 4.8, cap: 58.2, roe: 22, pb: 1.1, logoUrl: `${TV}/omv-petrom-sa-reg-s--600.png` },
  { name: "Banca Transilvania", ticker: "TLV", price: 21.40, change: 1.32, sector: "Banking", div: 4.8, pe: 8.2, cap: 36.8, roe: 17, pb: 1.4, logoUrl: `${TV}/banca-transilvania-cluj-ron1000--600.png` },
  { name: "Hidroelectrica", ticker: "H2O", price: 117.5, change: 0.85, sector: "Utilități", div: 4.9, pe: 11.2, cap: 62.3, roe: 19, pb: 2.1, logoUrl: `${TV}/speeh-hidroelectrica-sa--600.png` },
  { name: "Romgaz", ticker: "SNG", price: 38.50, change: -0.12, sector: "Energie", div: 6.8, pe: 5.1, cap: 16.7, roe: 25, pb: 1.3, logoUrl: `${TV}/societatea-national-gdr-regs--600.png` },
  { name: "Transgaz", ticker: "TGN", price: 87.60, change: 0.55, sector: "Utilități", div: 9.8, pe: 6.3, cap: 5.4, roe: 14, pb: 0.9, logoUrl: `${TV}/sntgn-transgaz-medias--600.png` },
  { name: "Transelectrica", ticker: "TEL", price: 27.80, change: 1.19, sector: "Utilități", div: 9.1, pe: 7.4, cap: 2.8, roe: 12, pb: 0.8, logoUrl: `${TV}/transelectrica--600.png` },
  { name: "BRD-Groupe SG", ticker: "BRD", price: 15.92, change: 0.91, sector: "Banking", div: 7.2, pe: 7.8, cap: 9.5, roe: 15, pb: 1.2, logoUrl: `${TV}/brd-groupe-societe-generale--600.png` },
  { name: "Fondul Proprietatea", ticker: "FP", price: 0.48, change: -0.35, sector: "Financiar", div: 7.8, pe: 9.1, cap: 4.2, roe: 9, pb: 0.7, logoUrl: `${TV}/fondul-proprietatea--600.png` },
  { name: "Digi Communications", ticker: "DIGI", price: 38.80, change: 2.14, sector: "Telecom", div: 0, pe: 18.4, cap: 8.7, roe: 8, pb: 3.2, logoUrl: `${TV}/digi-communications--600.png` },
  { name: "One United Properties", ticker: "ONE", price: 31.80, change: -1.40, sector: "Imobiliare", div: 3.2, pe: 12.8, cap: 2.1, roe: 11, pb: 1.4, logoUrl: `${TV}/one-united-properties--600.png` },
  { name: "Electrica", ticker: "EL", price: 31.00, change: 0.88, sector: "Utilități", div: 5.6, pe: 8.9, cap: 5.7, roe: 10, pb: 0.9, logoUrl: `${TV}/societatea-energetica-electrica--600.png` },
  { name: "MedLife", ticker: "M", price: 11.32, change: -0.81, sector: "Sănătate", div: 0, pe: 22.4, cap: 6.0, roe: 6, pb: 1.3, logoUrl: `${TV}/medlife--600.png` },
  { name: "Sphera Franchise", ticker: "SFG", price: 37.85, change: 0.47, sector: "Consum", div: 5.1, pe: 14.2, cap: 0.6, roe: 13, pb: 1.8, logoUrl: `${TV}/sphera-franchise-group--600.png` },
  { name: "Transport Trade", ticker: "TTS", price: 5.45, change: 0.43, sector: "Industrie", div: 6.4, pe: 7.8, cap: 0.4, roe: 18, pb: 1.4, logoUrl: `${TV}/transport-trade-services--600.png` },
  { name: "Conpet", ticker: "COTE", price: 82.00, change: -0.20, sector: "Energie", div: 8.2, pe: 6.4, cap: 0.5, roe: 16, pb: 1.0, logoUrl: `${TV}/conpet-ploiesti--600.png` },
  { name: "Aquila Part Prod", ticker: "AQ", price: 1.59, change: -0.61, sector: "Consum", div: 4.2, pe: 11.8, cap: 1.1, roe: 12, pb: 1.4, logoUrl: `${TV}/aquila-part-prod-com--600.png` },
  { name: "Purcari Wineries", ticker: "WINE", price: 18.50, change: 1.60, sector: "Consum", div: 4.8, pe: 10.5, cap: 0.7, roe: 14, pb: 1.5, logoUrl: `${TV}/purcari-wineries--600.png` },
  { name: "TeraPlast", ticker: "TRP", price: 0.49, change: 0.75, sector: "Industrie", div: 4.1, pe: 9.2, cap: 0.9, roe: 10, pb: 0.9, logoUrl: `${TV}/teraplast--600.png` },
  { name: "Bursa de Valori București", ticker: "BVB", price: 46.50, change: 1.03, sector: "Financiar", div: 3.6, pe: 15.8, cap: 0.44, roe: 11, pb: 1.7, logoUrl: `${TV}/bursa-de-valori-bucuresti--600.png` },
  { name: "Nuclearelectrica", ticker: "SNN", price: 58.70, change: 0.34, sector: "Energie", div: 5.5, pe: 9.6, cap: 8.8, roe: 16, pb: 1.5, logoUrl: `${TV}/societatea-nationala-nuclearelectrica--600.png` },
  { name: "Alro", ticker: "ALR", price: 1.39, change: -0.45, sector: "Industrie", div: 3.8, pe: 6.1, cap: 0.8, roe: 8, pb: 0.5, logoUrl: `${TV}/alro--600.png` },
];

// Sector color map for charts
export const SECTOR_COLORS: Record<string, string> = {
  "Energie": "#FFB800",
  "Banking": "#00D4FF",
  "Utilități": "#00FF94",
  "Telecom": "#9BA8B7",
  "Imobiliare": "#6C8EFF",
  "Consum": "#B57BFF",
  "Sănătate": "#FF4D6D",
  "Industrie": "#C87941",
  "Financiar": "#4DCCBD",
  "Fond": "#4DCCBD",
  "Transport": "#C87941",
};

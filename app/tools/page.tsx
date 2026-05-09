import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Instrumente Investiții BVB — Calculatoare & Tools | GhidBursa.ro",
  description: "Toate instrumentele GhidBursa.ro: simulator investiții, calculator dividende, screener BVB, calendar dividende și Fear & Greed Index.",
};

const TOOLS = [
  {
    title: "Screener Acțiuni BVB",
    description: "Filtrează după P/E, dividend yield, sector. Prețuri live TradingView.",
    href: "/screener",
    icon: "📊",
    tag: "Popular",
    tagColor: "var(--color-accent)",
  },
  {
    title: "Simulator Investiții",
    description: "Calculează câți bani poți face cu investiții regulate pe termen lung.",
    href: "/simulator-investitii",
    icon: "📈",
    tag: "Calculator",
    tagColor: "var(--color-green)",
  },
  {
    title: "Calendar Dividende BVB",
    description: "Toate datele ex-dividend, date de plată și randamente pe un calendar.",
    href: "/calendar-dividende",
    icon: "📅",
    tag: "Date",
    tagColor: "var(--color-gold)",
  },
  {
    title: "Fear & Greed Index BVB",
    description: "Indicele de sentiment al pieței. Cât de frică sau lăcomie este pe BVB?",
    href: "/fear-greed",
    icon: "😱",
    tag: "Sentiment",
    tagColor: "var(--color-red)",
  },
  {
    title: "Compară Brokeri BVB",
    description: "Compară comisioane, platforme și caracteristici la toți brokerii din România.",
    href: "/brokeri",
    icon: "🏦",
    tag: "Comparator",
    tagColor: "var(--color-purple)",
  },
  {
    title: "Ghiduri Investiții",
    description: "Ghiduri complete: cum investești pe BVB, Fidelis, declarații ANAF.",
    href: "/ghiduri",
    icon: "📚",
    tag: "Educație",
    tagColor: "var(--color-accent)",
  },
  {
    title: "Compară Acțiuni BVB",
    description: "Selectează 2-4 acțiuni și compară P/E, dividende, ROE, P/B instant.",
    href: "/compara",
    icon: "⚖️",
    tag: "Nou",
    tagColor: "var(--color-green)",
  },
];

export default function ToolsPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Acasă", href: "/" }, { name: "Instrumente" }]} />
      <div className="section-inner pt-[calc(var(--nav-h)+var(--ticker-h)+40px)] pb-20">
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
        <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
        <span>›</span>
        <span className="text-text-secondary">Instrumente</span>
      </div>

      <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,5vw,42px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-text mb-3">
        Instrumente <span className="gradient-text">investiții BVB</span>
      </h1>
      <p className="text-base text-text-secondary max-w-[600px] leading-[1.7] mb-10">
        Toate calculatoarele, screenerele și datele de care ai nevoie pentru a investi pe Bursa de Valori București. Gratuit.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {TOOLS.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="premium-card p-6 hover:border-accent-border block no-underline group transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-3xl">{tool.icon}</span>
              <span
                className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded"
                style={{ background: `${tool.tagColor}18`, color: tool.tagColor }}
              >
                {tool.tag}
              </span>
            </div>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-text mb-2 group-hover:text-accent transition-colors">
              {tool.title}
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">{tool.description}</p>
          </Link>
        ))}
      </div>
      </div>
    </>
  );
}

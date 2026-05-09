import type { Metadata } from "next";
import { STOCKS } from "@/lib/constants";
import { StockDetailContent } from "./StockDetailContent";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ ticker: string }> };

export async function generateStaticParams() {
  return STOCKS.map((s) => ({ ticker: s.ticker.toLowerCase() }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ticker } = await params;
  const stock = STOCKS.find((s) => s.ticker.toLowerCase() === ticker.toLowerCase());
  if (!stock) return { title: "Acțiune — GhidBursa.ro" };
  return {
    title: `${stock.name} (${stock.ticker}) — Preț Live, Analiză BVB | GhidBursa.ro`,
    description: `Detalii ${stock.name} (${stock.ticker}): preț, variație, sector ${stock.sector}. Analiză BVB pe GhidBursa.ro.`,
  };
}

export default async function StockPage({ params }: Props) {
  const { ticker } = await params;
  const stock = STOCKS.find((s) => s.ticker.toLowerCase() === ticker.toLowerCase());
  if (!stock) notFound();
  return <StockDetailContent stock={stock} />;
}

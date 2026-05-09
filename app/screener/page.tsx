import type { Metadata } from "next";
import { Suspense } from "react";
import { ScreenerContent } from "./ScreenerContent";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Screener BVB Live — Acțiuni, P/E, Dividende | GhidBursa.ro",
  description:
    "Screener live pentru acțiunile de pe Bursa de Valori București. Filtrează după P/E, dividend yield, capitalizare, sector și performanță.",
};

export default function ScreenerPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Acasă", href: "/" }, { name: "Screener BVB" }]} />
      <Suspense>
        <ScreenerContent />
      </Suspense>
    </>
  );
}


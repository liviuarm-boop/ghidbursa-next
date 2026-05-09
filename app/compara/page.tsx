import type { Metadata } from "next";
import { Suspense } from "react";
import { CompareContent } from "./CompareContent";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Compară Acțiuni BVB — P/E, Dividende, ROE | GhidBursa.ro",
  description: "Compară până la 4 acțiuni BVB: P/E, dividend yield, ROE, P/B, capitalizare. Instrument gratuit de analiză comparativă.",
};

export default function ComparePage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Acasă", href: "/" }, { name: "Instrumente", href: "/tools" }, { name: "Compară Acțiuni" }]} />
      <Suspense>
        <CompareContent />
      </Suspense>
    </>
  );
}

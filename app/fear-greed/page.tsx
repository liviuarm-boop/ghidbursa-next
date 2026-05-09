import type { Metadata } from "next";
import { FearGreedContent } from "./FearGreedContent";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Sentiment BVB — Indicele Fear & Greed | GhidBursa.ro",
  description: "Indicele de sentiment al pieței BVB: Fear & Greed. Află dacă piața e dominată de frică sau lăcomie.",
};

export default function FearGreedPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Acasă", href: "/" }, { name: "Sentiment BVB" }]} />
      <FearGreedContent />
    </>
  );
}

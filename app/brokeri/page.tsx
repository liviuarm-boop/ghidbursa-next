import type { Metadata } from "next";
import { BrokersPageContent } from "./BrokersPageContent";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Cel Mai Bun Broker România 2026 — Comparație Completă | GhidBursa.ro",
  description:
    "Compară cei mai buni brokeri pentru Bursa de Valori București: XTB, Trading 212, IBKR, eToro, Plus500. Comisioane reale, recenzii și verdict.",
  openGraph: {
    title: "Cel Mai Bun Broker România 2026 — Comparație Completă | GhidBursa.ro",
    description:
      "Comparație completă a celor mai buni brokeri disponibili în România 2026: XTB, Trading 212, eToro, Plus500, Interactive Brokers.",
    url: "https://www.ghidbursa.ro/brokeri",
    type: "website",
  },
};

export default function BrokeriPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Acasă", href: "/" }, { name: "Compară Brokeri BVB" }]} />
      <BrokersPageContent />
    </>
  );
}

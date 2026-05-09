import type { Metadata } from "next";
import { CumInvestestiContent } from "./CumInvestestiContent";

export const metadata: Metadata = {
  title: "Cum să investești la BVB în 2026 — Ghid complet pentru începători | GhidBursa.ro",
  description: "Ghid complet pentru a investi la Bursa de Valori București în 2026. De la alegerea brokerului la primul ordin, impozitare și strategii pentru începători.",
};

export default function CumInvestestiPage() {
  return <CumInvestestiContent />;
}

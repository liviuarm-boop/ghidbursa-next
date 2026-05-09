import type { Metadata } from "next";
import { SimulatorContent } from "./SimulatorContent";

export const metadata: Metadata = {
  title: "Simulator Investiții România 2026 — BVB vs Depozite vs Fidelis vs Aur | GhidBursa.ro",
  description: "Compară randamentul BVB cu depozite bancare, titluri Fidelis și aur pe orice perioadă. Cu inflație română și grafic interactiv. Gratuit.",
};

export default function SimulatorPage() {
  return <SimulatorContent />;
}

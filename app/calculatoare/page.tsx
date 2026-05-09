import type { Metadata } from "next";
import { CalculatoareContent } from "./CalculatoareContent";

export const metadata: Metadata = {
  title: "Calculatoare Investiții — Dividende, Impozit, Dobândă Compusă | GhidBursa.ro",
  description:
    "Calculatoare gratuite pentru investitori: simulator dividende, impozit câștig capital, dobândă compusă, randament portofoliu BVB.",
};

export default function CalculatoarePage() {
  return <CalculatoareContent />;
}

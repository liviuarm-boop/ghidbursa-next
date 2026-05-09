import type { Metadata } from "next";
import { GlosarContent } from "./GlosarContent";

export const metadata: Metadata = {
  title: "Glosar Investiții BVB — Termeni Explicați | GhidBursa.ro",
  description: "Glosar complet de termeni de investiții: acțiuni, dividende, P/E, ETF, CFD, BVB. Explicați simplu, cu exemple.",
};

export default function GlosarPage() {
  return <GlosarContent />;
}

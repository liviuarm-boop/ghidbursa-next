import type { Metadata } from "next";
import { GhiduriContent } from "./GhiduriContent";

export const metadata: Metadata = {
  title: "Ghiduri Investiții BVB — Dividende, Fidelis, Fiscal | GhidBursa.ro",
  description:
    "Ghiduri complete pentru investitorii de pe Bursa de Valori București: dividende, Fidelis, impozitare, Declarația Unică, strategii de portofoliu.",
};

export default function GhiduriPage() {
  return <GhiduriContent />;
}

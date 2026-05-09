import type { Metadata } from "next";
import { PortofoliuContent } from "./PortofoliuContent";

export const metadata: Metadata = {
  title: "Portofoliu Investiții pentru Începători România 2026 — 3 Modele Complete | GhidBursa.ro",
  description: "3 portofolii model pentru investitori la început de drum în România: conservator, echilibrat și agresiv. De la 500 RON la 10.000 RON, pas cu pas.",
};

export default function PortofoliuPage() {
  return <PortofoliuContent />;
}

import type { Metadata } from "next";
import { TitluriStatContent } from "./TitluriStatContent";

export const metadata: Metadata = {
  title: "Titluri de Stat România 2026 — Fidelis, Tezaur, Obligațiuni Ghid Complet | GhidBursa.ro",
  description: "Ghid complet titluri de stat România 2026: Fidelis, Tezaur și obligațiuni de stat. Dobânzi, riscuri, cum cumperi și diferențele dintre programe.",
};

export default function Page() {
  return <TitluriStatContent />;
}

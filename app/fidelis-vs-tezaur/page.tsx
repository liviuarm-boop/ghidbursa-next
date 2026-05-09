import type { Metadata } from "next";
import { FidelisVsTezaurContent } from "./FidelisVsTezaurContent";

export const metadata: Metadata = {
  title: "Fidelis vs Tezaur | Titluri de stat 2026",
  description: "Comparație între titlurile de stat Fidelis și Tezaur: unde se cumpără, lichiditate, dobândă, risc și potrivire.",
};

export default function FidelisVsTezaurPage() {
  return <FidelisVsTezaurContent />;
}

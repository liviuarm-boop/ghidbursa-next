import type { Metadata } from "next";
import { CumAlegiBrokerContent } from "./CumAlegiBrokerContent";

export const metadata: Metadata = {
  title: "Cum alegi un broker în România | GhidBursa",
  description: "Ghid practic pentru alegerea unui broker în România: reglementare, comisioane, produse, risc, taxe și experiență.",
};

export default function CumAlegiBrokerPage() {
  return <CumAlegiBrokerContent />;
}

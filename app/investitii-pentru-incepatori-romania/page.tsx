import type { Metadata } from "next";
import { InvestitiiIncepatoriContent } from "./InvestitiiIncepatoriContent";

export const metadata: Metadata = {
  title: "Investiții pentru începători România | Ghid 2026",
  description: "Ghid pentru începători în România: fond de siguranță, broker, ETF-uri, BVB, titluri de stat, risc și taxe.",
};

export default function InvestitiiIncepatoriPage() {
  return <InvestitiiIncepatoriContent />;
}

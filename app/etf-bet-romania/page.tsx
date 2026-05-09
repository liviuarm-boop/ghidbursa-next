import type { Metadata } from "next";
import { EtfBetContent } from "./EtfBetContent";

export const metadata: Metadata = {
  title: "ETF BET România 2026 — Cum Investești în Toată Bursa Dintr-o Singură Acțiune | GhidBursa.ro",
  description: "Ghid complet ETF-uri disponibile pe BVB în 2026. ETF BET Patria, cum funcționează, comisioane, avantaje față de acțiunile individuale.",
};

export default function EtfBetPage() {
  return <EtfBetContent />;
}

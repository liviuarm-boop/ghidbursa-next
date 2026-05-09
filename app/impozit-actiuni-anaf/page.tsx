import type { Metadata } from "next";
import { ImpozitActiuniContent } from "./ImpozitActiuniContent";

export const metadata: Metadata = {
  title: "Impozit pe Acțiuni și Investiții România 2026 — Ghid Complet ANAF | GhidBursa.ro",
  description: "Tot despre impozitul pe câștiguri din acțiuni, dividende și investiții în România 2026. Cote, declarare ANAF, CASS și optimizare fiscală legală.",
};

export default function ImpozitActiuniPage() {
  return <ImpozitActiuniContent />;
}

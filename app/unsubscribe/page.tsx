import type { Metadata } from "next";
import { UnsubscribeContent } from "./UnsubscribeContent";

export const metadata: Metadata = {
  title: "Dezabonare Newsletter | GhidBursa.ro",
  description: "Dezabonează-te de la newsletterul GhidBursa.ro. Introdu emailul tău și îl eliminăm instant din baza de date.",
  robots: { index: false, follow: false },
};

export default function UnsubscribePage() {
  return <UnsubscribeContent />;
}

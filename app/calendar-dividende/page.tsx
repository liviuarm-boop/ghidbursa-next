import type { Metadata } from "next";
import { CalendarContent } from "./CalendarContent";

export const metadata: Metadata = {
  title: "Calendar Dividende BVB 2026 — Date Ex-Dividend | GhidBursa.ro",
  description: "Calendar complet dividende BVB 2026: date ex-dividend, sume pe acțiune, randament. Actualizat.",
};

export default function CalendarPage() {
  return <CalendarContent />;
}

import type { Metadata } from "next";
import { BrokeriAutorizatiContent } from "./BrokeriAutorizatiContent";

export const metadata: Metadata = {
  title: "Brokeri autorizați în România | Verificare ASF",
  description: "Cum verifici dacă un broker este autorizat sau reglementat și ce înseamnă ASF, CySEC, FCA sau alte autorități.",
};

export default function BrokeriAutorizatiPage() {
  return <BrokeriAutorizatiContent />;
}

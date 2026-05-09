import type { Metadata } from "next";
import { DespreContent } from "./DespreContent";

export const metadata: Metadata = {
  title: "Despre GhidBursa.ro — Contact | GhidBursa.ro",
  description: "Despre echipa GhidBursa.ro: misiunea noastră, cum funcționăm, contact și transparență.",
};

export default function DesprePage() {
  return <DespreContent />;
}

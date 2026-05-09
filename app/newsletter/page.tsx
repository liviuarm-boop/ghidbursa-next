import type { Metadata } from "next";
import { NewsletterContent } from "./NewsletterContent";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Newsletter GhidBursa — Alerte BVB Săptămânale | GhidBursa.ro",
  description:
    "Abonează-te la newsletterul GhidBursa: alerte dividende, emisiuni Fidelis, analize BVB săptămânale. Gratuit, fără spam.",
};

export default function NewsletterPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Acasă", href: "/" }, { name: "Newsletter" }]} />
      <NewsletterContent />
    </>
  );
}

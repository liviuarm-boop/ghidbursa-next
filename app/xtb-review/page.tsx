import type { Metadata } from "next";
import { XTBReviewContent } from "./XTBReviewContent";

export const metadata: Metadata = {
  title: "Review XTB România 2026 — Comisioane, Platformă, Avantaje | GhidBursa.ro",
  description:
    "Review complet XTB România 2026. Comisioane, platformă xStation, siguranță, avantaje și dezavantaje. Tot ce trebuie să știi înainte să deschizi cont.",
  openGraph: {
    title: "Review XTB România 2026 — Comisioane, Platformă, Avantaje | GhidBursa.ro",
    description:
      "Review complet XTB România 2026. Comisioane, platformă xStation, siguranță, avantaje și dezavantaje.",
    url: "https://www.ghidbursa.ro/xtb-review",
    type: "website",
  },
};

export default function XTBReviewPage() {
  return <XTBReviewContent />;
}

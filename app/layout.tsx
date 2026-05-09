import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TickerTapeWrapper } from "@/components/layout/TickerTapeWrapper";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { BackToTop } from "@/components/layout/BackToTop";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { I18nProvider } from "@/lib/i18n";

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GhidBursa.ro — Brokeri BVB, Screener Live, Ghiduri Fidelis & Dividende",
    template: "%s | GhidBursa.ro",
  },
  description:
    "Ghid independent pentru investitori pe BVB. Compară brokeri, screener live acțiuni, ghiduri Fidelis, dividende și declarații ANAF. Gratuit.",
  keywords: [
    "bursa de valori bucuresti",
    "investitii BVB",
    "broker romania",
    "fidelis 2026",
    "dividende BVB",
    "screener actiuni",
  ],
  authors: [{ name: "GhidBursa.ro" }],
  metadataBase: new URL("https://www.ghidbursa.ro"),
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-icon.svg", type: "image/svg+xml" },
    ],
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "ro_RO",
    url: "https://www.ghidbursa.ro",
    siteName: "GhidBursa.ro",
    title: "GhidBursa.ro — Brokeri BVB, Screener Live, Ghiduri",
    description:
      "Compară brokeri, screener BVB live, ghiduri Fidelis și dividende pentru investitori români.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@GhidBursa",
    title: "GhidBursa.ro — Brokeri BVB, Screener Live, Ghiduri",
    description:
      "Compară brokeri BVB, screener live, ghiduri Fidelis și dividende. Gratuit.",
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large" as const,
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  other: {
    "theme-color": "#080B0F",
    "content-language": "ro",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ro"
      data-scroll-behavior="smooth"
      className={`${ibmPlexSans.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <I18nProvider>
          <Navbar />
          <TickerTapeWrapper />
          <main className="flex-1">{children}</main>
          <Footer />
          <BackToTop />
          <MobileBottomNav />
          <CookieConsent />
        </I18nProvider>
      </body>
    </html>
  );
}

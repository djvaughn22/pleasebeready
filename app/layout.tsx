import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import OpenMirrorFooter from "./OpenMirrorFooter";
import OpenMirrorNav from "./OpenMirrorNav";
import Script from "next/script";
import ClickMeasure from "./components/ClickMeasure";

export const metadata: Metadata = {
  metadataBase: new URL("https://pleasebeready.com"),
  title: { default: "PleaseBeReady", template: "%s | PleaseBeReady" },
  description:
    "Household emergency plans, food and water amounts, checklists and practical guidance for power outages, boil-water notices, storms, travel and everyday readiness. Plans stay on your device.",
  openGraph: { siteName: "PleaseBeReady", type: "website", locale: "en_US" },
  // Google Search Console ownership for https://pleasebeready.com/ (Nov 22 2026). The value is
  // public by design; removing it un-verifies the property. Not analytics: it sends nothing.
  verification: { google: "OUktughxmxBDGMuhx5Dz6N1_FkB07ri1IqxVhIqmGJw" },
};

// The display face for the wordmark and section headings (.pbr-display in globals.css).
const display = Archivo({ subsets: ["latin"], weight: ["700", "800", "900"], variable: "--font-display", display: "swap" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning lang="en" className={`antialiased ${display.variable}`}>
      <body>
        <OpenMirrorNav
          site="PleaseBeReady.com"
          accent="#F97316"
          links={[
            { emoji: "🏠", name: "Home", href: "/" },
            { emoji: "✔️", name: "Get Ready", href: "/ready" },
            { emoji: "📝", name: "Household plan", href: "/household-plan" },
            { emoji: "⭐", name: "My Ready Lists", href: "/lists" },
            { emoji: "📖", name: "Guides", href: "/guides" },
            { emoji: "✅", name: "Emergency checklist", href: "/checklist" },
            { emoji: "🌅", name: "Daily Readiness Check", href: "/today" },
            { emoji: "📚", name: "Preparedness Bookshelf", href: "/books" },
            { emoji: "ℹ️", name: "About PleaseBeReady", href: "/about" },
          ]}
        />
        <ClickMeasure />
        {children}
        <OpenMirrorFooter />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-6GR2LFSSW1"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-6GR2LFSSW1');`}
        </Script>
      </body>
    </html>
  );
}

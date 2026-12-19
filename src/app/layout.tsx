import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { company } from "@/lib/site";

const geistSans = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${company.domain}`),
  title: {
    default: `${company.name} — Research & investment in applied AI`,
    template: `%s — ${company.name}`,
  },
  description: company.description,
  keywords: [
    "OPR ASHNAAI LLP",
    "AI research",
    "AI investment",
    "applied artificial intelligence",
    "foundation models",
    "agentic systems",
    "evaluation",
    "India AI",
  ],
  openGraph: {
    type: "website",
    url: `https://${company.domain}`,
    siteName: company.name,
    title: `${company.name} — Research & investment in applied AI`,
    description: company.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.name}`,
    description: company.tagline,
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-ink font-sans text-paper antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" style={{ paddingTop: "var(--nav-h)" }}>
          {children}
        </main>
        <SiteFooter />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: company.name,
              url: `https://${company.domain}`,
              description: company.description,
              email: company.email,
              foundingDate: company.incorporatedOn,
              address: {
                "@type": "PostalAddress",
                streetAddress: company.registeredOffice.line1,
                addressLocality: company.registeredOffice.city,
                addressRegion: company.registeredOffice.state,
                postalCode: company.registeredOffice.postalCode,
                addressCountry: "IN",
              },
              identifier: [
                { "@type": "PropertyValue", propertyID: "LLPIN", value: company.llpin },
                { "@type": "PropertyValue", propertyID: "PAN", value: company.pan },
                { "@type": "PropertyValue", propertyID: "TAN", value: company.tan },
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
